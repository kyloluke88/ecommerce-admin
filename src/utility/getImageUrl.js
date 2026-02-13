/**
 * Helper function to get image URL from static path
 * In Vite, files in public/static are served from /static/
 * With base path from env, they're at {basePath}/static/
 */
export function getImageUrl(path) {
  if (!path) return '';
  
  // Get base path from environment variable
  // Vite exposes VITE_* variables as import.meta.env.VITE_*
  // Also check process.env.PUBLIC_URL (defined in vite.config.js)
  const basePath = process.env.VITE_BASE_PATH || 
                   (typeof process !== 'undefined' && process.env?.PUBLIC_URL) || 
                   '/strikingdash-react';
  
  // If path already starts with /, prepend base path if needed
  if (path.startsWith('/')) {
    // If it already includes the base path, return as is
    if (path.startsWith(basePath)) {
      return path;
    }
    // Otherwise, prepend base path
    return `${basePath}${path}`;
  }
  
  // If path starts with 'static/', convert to absolute path with base
  if (path.startsWith('static/')) {
    return `${basePath}/${path}`;
  }
  
  // Otherwise, assume it's a relative path and prepend /static/ with base
  return `${basePath}/static/${path}`;
}

