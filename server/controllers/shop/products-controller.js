const Product = require("../../models/Product");

const getFilteredProducts = async (req, res) => {
  try {
    const {
      category = [],
      brand = [],
      sortBy = "price-lowtohigh",
      minPrice = 0,
      maxPrice = 100000,
      keyword = "",
      page = 1,
      limit = 20
    } = req.query;

    let filters = {};

    if (category.length) {
      filters.category = { $in: category.split(",") };
    }

    if (brand.length) {
      filters.brand = { $in: brand.split(",") };
    }

    if (keyword.trim() !== "") {
      filters.title = { $regex: keyword, $options: "i" };
    }

    filters.price = {
      $gte: parseFloat(minPrice),
      $lte: parseFloat(maxPrice)
    };

    let sort = {};
    switch (sortBy) {
      case "price-lowtohigh": sort.price = 1; break;
      case "price-hightolow": sort.price = -1; break;
      case "title-atoz": sort.title = 1; break;
      case "title-ztoa": sort.title = -1; break;
      default: sort.price = 1; break;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Run count and find in parallel for better performance
    const [products, totalProducts] = await Promise.all([
      Product.find(filters)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(), // Use lean() for 5x faster read performance
      Product.countDocuments(filters)
    ]);

    res.set("Cache-Control", "public, max-age=60"); // Cache for 1 minute
    res.status(200).json({
      success: true,
      data: products,
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
      currentPage: parseInt(page)
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};


const getProductDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).lean();

    if (!product)
      return res.status(404).json({
        success: false,
        message: "Product not found!",
      });

    res.set("Cache-Control", "public, max-age=300"); // Cache for 5 minutes
    res.status(200).json({
      success: true,
      data: product,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};


module.exports = { getFilteredProducts, getProductDetails };
