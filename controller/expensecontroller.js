import { response } from "express";
import expense from "../models/expense.js";
////crud operations|
//common strauctur for every API
export const createexp = async (req, res) => {
  try {
    const { title, amount, categories } = req.body; //in destruring method
    const newexpense = await expense.create({
      title: title,
      amount: amount,
      categories: categories
    });
    res.json({
      message: "data inseted",
      success: true,
      data:newexpense
    });
  } catch (error) {
    res.json({
      message: error,
      success: false,
    });
  }
};
export const retirve = async (req, res) => {
  try {
    const data = await expense.find();
    res.json({
      message: "data retrived",
      success: true,
      savin: data,
    });
  } catch (error) {
    res.json({
      message: "failed to data retrived",
      success: true,
    });
  }
};
export const singleview = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await expense.findById(id);
    res.json({
      message: "data retrived",
      success: true,
      data: user,
    });
  } catch (error) {
    res.json({
      message: "data not retrived",
      success: false,
    });
  }
};

export const del = async (req, res) => {
  try {
    const id = req.params.me;
    const delet = await expense.findByIdAndDelete(id);
    res.json({
      message: "data deleted",
      success: true,
    });
  } catch (error) {
    res.json({
      message: "data not deleted",
      success: false,
    });
  }
};
export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, categories, amount } = req.body;
    console.log(req.body)
    const upda = await expense.findByIdAndUpdate(id, req.body, { new: true });
    res.json({
      message: "updated",
      data:upda
      
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "not done"
    });
  }
};
