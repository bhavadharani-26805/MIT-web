import React, { useState, useRef } from "react";
import { Layout } from "../../layouts/Layout";
import * as XLSX from 'xlsx';

export const GalleryBulkUpload = () => {
  const [excelFile, setExcelFile] = useState(null);
  const [images, setImages] = useState([]);
  const dropRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState([]);
  const [results, setResults] = useState(null);

  const handleExcelChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setExcelFile(file);
      readExcelFile(file);
    }
  };

  const readExcelFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      
      console.log('Excel data:', jsonData);
      setProgress(prev => [...prev, `📊 Found ${jsonData.length} entries in Excel`]);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files.slice(0, 100));
    setProgress(prev => [...prev, `📷 Selected ${files.length} images`]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) return;
    const combined = [...images, ...files];
    setImages(combined.slice(0, 100));
    setProgress(prev => [...prev, `📥 Dropped ${files.length} images (total selected ${Math.min(combined.length,100)})`]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // concurrency-limited uploader with optional auth token
  const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append('files', imageFile, imageFile.name);

    const headers = {};
    const token = import.meta.env.VITE_API_TOKEN;
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${import.meta.env.VITE_API_URL}/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to upload image: ${response.statusText} ${text}`);
    }

    const data = await response.json();
    // Strapi may return an array
    const fileObj = Array.isArray(data) ? data[0] : data;
    return fileObj.id;
  };

  const createGalleryEntry = async (title, description, category, imageId) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/galleries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          title,
          description,
          category,
          image: imageId,
          publishedAt: new Date().toISOString(),
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to create gallery entry: ${response.statusText}`);
    }

    return await response.json();
  };

  const handleUpload = async () => {
    if (!excelFile || images.length === 0) {
      alert('Please select both Excel file and images');
      return;
    }

    setUploading(true);
    setProgress([]);
    setResults({ success: 0, failed: 0 });

    try {
      // Read Excel file
      const reader = new FileReader();
      reader.onload = async (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const excelData = XLSX.utils.sheet_to_json(worksheet);

        let successCount = 0;
        let failCount = 0;

        // normalize image map by filename (case-insensitive)
        const imageMap = new Map();
        for (const img of images) {
          imageMap.set(img.name.trim().toLowerCase(), img);
        }

        // Create tasks for each excel row
        const tasks = excelData.map((row) => async () => {
          const { filename, title, description, category } = row;
          if (!filename || !title) {
            setProgress(prev => [...prev, `⚠️ Skipping row - missing filename or title`]);
            failCount++;
            return;
          }

          const key = String(filename).trim().toLowerCase();
          const imageFile = imageMap.get(key);

          if (!imageFile) {
            setProgress(prev => [...prev, `❌ Image not found: ${filename}`]);
            failCount++;
            return;
          }

          try {
            setProgress(prev => [...prev, `📤 Uploading: ${filename}...`]);
            const imageId = await uploadImage(imageFile);

            setProgress(prev => [...prev, `✍️ Creating entry: "${title}"...`]);
            await createGalleryEntry(title, description, category, imageId);

            setProgress(prev => [...prev, `✅ Success: ${title}`]);
            successCount++;
          } catch (error) {
            setProgress(prev => [...prev, `❌ Failed: ${filename} - ${error.message}`]);
            failCount++;
          }
        });

        // run tasks in batches with limited concurrency
        const concurrency = 4;
        for (let i = 0; i < tasks.length; i += concurrency) {
          const batch = tasks.slice(i, i + concurrency).map(fn => fn());
          // eslint-disable-next-line no-await-in-loop
          await Promise.all(batch);
        }

        setResults({ success: successCount, failed: failCount });
        setProgress(prev => [
          ...prev,
          '',
          `📊 Upload Complete!`,
          `✅ Successful: ${successCount}`,
          `❌ Failed: ${failCount}`
        ]);
        setUploading(false);
      };

      reader.readAsArrayBuffer(excelFile);
    } catch (error) {
      setProgress(prev => [...prev, `❌ Error: ${error.message}`]);
      setUploading(false);
    }
  };

  return (
    <Layout header={1} footer={1} breadcrumbTitle="Gallery Bulk Upload" breadcrumbSubtitle="Upload multiple gallery images at once">
      <section>
        <div className="td_height_120 td_height_lg_80" />
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="td_card td_style_1 td_radius_10">
                <div className="td_card_in">
                  <h2 className="td_card_title td_fs_40 td_mb_20">Gallery Bulk Upload</h2>
                  
                  <div className="td_mb_30">
                    <h4 className="td_fs_20 td_mb_15">Instructions:</h4>
                    <ol className="td_list td_style_1 td_mb_20">
                      <li>Prepare an Excel file (.xlsx) with columns: <code>filename</code>, <code>title</code>, <code>description</code>, <code>category</code></li>
                      <li>Select the Excel file below</li>
                      <li>Select all the image files referenced in the Excel</li>
                      <li>Click "Upload Gallery" to start the process</li>
                    </ol>
                    
                    <div className="alert alert-info">
                      <strong>Excel Format Example:</strong><br/>
                      <table className="table table-sm mt-2">
                        <thead>
                          <tr>
                            <th>filename</th>
                            <th>title</th>
                            <th>description</th>
                            <th>category</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>campus-1.jpg</td>
                            <td>Main Campus</td>
                            <td>Campus building</td>
                            <td>campus</td>
                          </tr>
                          <tr>
                            <td>lab-1.jpg</td>
                            <td>Computer Lab</td>
                            <td>State of art lab</td>
                            <td>facility</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="td_mb_20">
                    <label className="td_medium td_heading_color td_mb_12">
                      Excel File (.xlsx) *
                    </label>
                    <input
                      type="file"
                      accept=".xlsx,.xls"
                      onChange={handleExcelChange}
                      className="td_form_field td_medium td_white_bg"
                      disabled={uploading}
                    />
                  </div>

                  <div className="td_mb_30">
                    <label className="td_medium td_heading_color td_mb_12">
                      Image Files (multiple) *
                    </label>
                    <div
                      ref={dropRef}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      className="p-3 border rounded"
                      style={{ backgroundColor: '#fff', cursor: 'copy' }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImagesChange}
                        className="td_form_field td_medium td_white_bg"
                        disabled={uploading}
                      />
                      <div className="td_mt_10 td_fs_14 text-muted">
                        Or drag & drop up to 100 images here. Filenames must match <code>filename</code> column in Excel.
                      </div>
                    </div>
                    {images.length > 0 && (
                      <small className="text-muted">{images.length} images selected (max 100)</small>
                    )}
                  </div>

                  <button
                    onClick={handleUpload}
                    disabled={uploading || !excelFile || images.length === 0}
                    className="td_btn td_style_1 td_type_1 td_medium"
                  >
                    {uploading ? 'Uploading...' : 'Upload Gallery'}
                  </button>

                  {progress.length > 0 && (
                    <div className="td_mt_30">
                      <h4 className="td_fs_20 td_mb_15">Progress:</h4>
                      <div 
                        className="p-3 border rounded" 
                        style={{ 
                          maxHeight: '400px', 
                          overflowY: 'auto', 
                          backgroundColor: '#f8f9fa',
                          fontFamily: 'monospace',
                          fontSize: '14px'
                        }}
                      >
                        {progress.map((msg, idx) => (
                          <div key={idx}>{msg}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {results && (
                    <div className="td_mt_20">
                      <div className="alert alert-success">
                        <strong>Upload Complete!</strong><br/>
                        ✅ Successful: {results.success}<br/>
                        ❌ Failed: {results.failed}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="td_height_120 td_height_lg_80" />
      </section>
    </Layout>
  );
};
