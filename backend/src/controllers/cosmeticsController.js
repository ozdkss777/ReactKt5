import { unlink } from "fs/promises";
import Cosmetic from "../models/Cosmetic.js";
import fileService from "../services/fileService.js";

export default new (class CosmeticController {
 
async CreateCosmetic(req, res) {
    try {
    const { name, brand, skinType, price, description, categoryId } = req.body;

      if (!name ||!brand||!skinType|| !price || !description||!categoryId) {
        return res.status(400).json({ message: "Заполните все поля" });
      }
      const imagesPath = [];

      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          let checkFile = await fileService.saveFile(file);

          imagesPath.push(checkFile);
        }
      }

      const newCos = await Cosmetic.create({
        name,
         brand, 
         skinType, 
         price,
          
          description, 
        userId: req.user._id,
        images: imagesPath,
      });

      res.status(200).json(newCos);
    } catch (err) {
   res.status(500).json({ message: "Ошибка при добавлении косметики : " + err });

    }
  }

async Getcosm(req, res) {
  try {
    const { categoryId, brand, price } = req.query;
    const filter = {};

    if (categoryId) filter.categoryId = categoryId;
    if (brand) filter.brand = brand;
    if (price) filter.price = { $lte: Number(price) };

    const cosmetic = await Cosmetic.find(filter);
    res.status(200).json(cosmetic);
  } catch (err) {
    console.log("Ошибка при получении ухода: " + err);
    res.status(500).json({ message: "Ошибка при получении ухода" });
  }
}

  async GetCosm(req, res) {
    try {
      const { id } = req.params;
      const cosmetic = await Cosmetic.findById(id);
      if (!cosmetic) {
        return res.status(404).json({ message: "косметика не найдена" });
      }
      res.status(200).json(cosmetic);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении косметики: " + err });
    }
  }

 
  async UpdateCos(req, res) {
    try {
      const { id } = req.params;
      const {  name,brand, skinType,  price,description, userId, images } =req.body;

      const cosmetic = await Cosmetic.findByIdAndUpdate(id, {
        name,brand, skinType,  price,description, userId, images
      });

      if (cosmetic) {
        return res.json(cosmetic);
      }
      res.send("Такой продукт не найден");
    } catch (err) {
      console.log("Ошибка при обновлении косметики : " + err);
    }
  }

  async DeleteCos(req, res) {
  try {
      const { id } = req.params;
      const cosmetic = await Cosmetic.findByIdAndDelete(id);
      res.status(200).json(cosmetic);
    } catch (err) {
      console.log("Ошибка при удалении ухода : " + err);
    }
}
})
();
