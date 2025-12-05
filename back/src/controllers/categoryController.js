import * as CategoryService from "../services/categoryService.js";

//obtener todas los categorías

export const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Nota: Como las categorías seran predeterminadas solo necesito traerlas desde la
//base de datos hacia el front.
//Es decir que el controller solo recibira esa petición por parte del usuario mediante
//un select y se la pasara al service para que realice la función,
// no habra modificaciones desde el front.
//Las categorías se implantaran por defecto en el archivo seedCategories.js y solo podran
//modificarse desde back
