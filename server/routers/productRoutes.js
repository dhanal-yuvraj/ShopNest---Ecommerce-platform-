const express = require('express');
const router = express.Router();
const {admin} = require('../middlewares/adminMiddleware');
const{protect} = require('../middlewares/authMiddleware');
const {getProducts, getProductById, createProduct, updateProduct, deleteProduct} = require('../controllers/productController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // Temporary storage for uploaded files

//all products (no authentication required becuse we did't include protect middleware)
router.get('/', getProducts);


router.post('/', protect, admin, upload.single('image'), createProduct);
router.get('/:id', getProductById);
router.put('/:id', protect, admin, upload.single('image'), updateProduct);
router.delete('/:id', protect, admin, deleteProduct);


module.exports = router;