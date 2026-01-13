const cloudinary = require('cloudinary').v2;

// Check if Cloudinary credentials are valid
const hasValidCredentials = 
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET &&
    process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' &&
    process.env.CLOUDINARY_API_KEY !== 'your_api_key' &&
    process.env.CLOUDINARY_API_SECRET !== 'your_api_secret';

// Configure Cloudinary if credentials are valid
if (hasValidCredentials) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    console.log('✅ Cloudinary configured successfully');
    console.log(`   Cloud Name: ${process.env.CLOUDINARY_CLOUD_NAME}`);
} else {
    console.log('⚠️ Cloudinary not configured - using base64 fallback');
    console.log('   To enable Cloudinary, update backend/config/config.env with your credentials');
}

// Export cloudinary instance and validation function
module.exports = {
    cloudinary,
    isConfigured: () => hasValidCredentials
};

