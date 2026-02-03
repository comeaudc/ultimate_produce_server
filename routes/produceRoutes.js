import express from "express";
import Produce from "../models/produceSchema.js";

const router = express.Router();

// Create
router
  .route("/")
  .post(async (req, res) => {
    let newProduce = await Produce.insertOne(req.body);

    res.json(newProduce);
  })
  // Read
  .get(async (req, res) => {
    let allProduce = await Produce.find({});

    res.json(allProduce);
  });

// Update
router
  .route("/:id")
  .put(async (req, res) => {
    let updatedProduce = await Produce.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }, // Allows return of updated object in db
    );

    res.json(updatedProduce);
  })
  .delete(async (req, res) => {
    let deletedProduce = await Produce.findByIdAndDelete(req.params.id);

    res.json(deletedProduce);
  })
  .get(async (req, res) => {
    let oneProduce = await Produce.findById(req.params.id);

    res.json(oneProduce);
  });

// Get all other produce in that category
router.get("/:id/category", async (req, res) => {
  let currentProduce = await Produce.findById(req.params.id);

  let otherProduce = await currentProduce.getCategory();

  res.json(otherProduce);
});

router.get("/:price/price", async (req, res) => {
  let produce = await Produce.priceAbove(Number(req.params.price));

  res.json(produce);
});

router.get("/cheaper/:id", async (req, res) => {
  let cheaperProduce = await Produce.cheaperItems(req.params.id);

  res.json(cheaperProduce);
});

export default router;
