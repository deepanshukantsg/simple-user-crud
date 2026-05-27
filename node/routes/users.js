import express from "express";
import { checkFileExists } from "../utils/checkFileExists.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { getParsedData } from "../utils/getParsedData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const usersDbPath = path.join(__dirname, "../db/users.json");

const router = express.Router();

router.get("/", async (req, res) => {
  const dbExists = checkFileExists("../db/users.json");

  if (!dbExists) {
    return res.status(404).json({ message: "users.json not found" });
  }

  const usersData = await fs.readFile(usersDbPath, "utf-8");
  const parsed = usersData ? JSON.parse(usersData) : [];

  return res.status(200).json({
    message: "Users found successfully!",
    data: parsed,
  });
});

router.param("id", (req, res, next) => {
  const userId = req?.params?.id;
  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }
  next();
});

// get a user with /:id
router.get("/:id", async (req, res) => {
  const userId = req?.params?.id;

  const usersData = await getParsedData("../db/users.json");

  const userFound = usersData?.find((usr) => usr?.id === Number(userId));
  if (!userFound) {
    return res.status(404).json({
      message: "User not found with this id",
    });
  }

  return res.status(200).json({
    message: "User Found!",
    data: userFound,
  });
});

// update a user with /:id
router.put("/:id", async (req, res) => {
  const userId = req?.params?.id;
  const usersDataToUpdate = req?.body;

  const usersData = await getParsedData("../db/users.json");

  const userFound = usersData?.find((usr) => usr?.id === Number(userId));
  if (!userFound) {
    return res.status(404).json({
      message: "User not found with this id",
    });
  }
  const updatedUserData = usersData.map((usr) =>
    usr?.id === Number(userId) ? { id: usr?.id, ...usersDataToUpdate } : usr,
  );

  await fs.writeFile(usersDbPath, JSON.stringify(updatedUserData));

  return res.status(200).json({
    message: "User updated successfully",
    data: {
      ...userFound,
      ...usersDataToUpdate,
    },
  });
});

// create a new user
router.post("/", async (req, res) => {
  const newUserData = req?.body;

  const usersData = await getParsedData("../db/users.json");

  if (usersData?.length === 0) {
    await fs.writeFile(
      usersDbPath,
      JSON.stringify([
        {
          id: Math.random(),
          ...newUserData,
        },
      ]),
    );

    return res.status(200).json({
      message: "New user is created!",
      data: newUserData,
    });
  }

  await fs.writeFile(
    usersDbPath,
    JSON.stringify([
      ...usersData,
      {
        id: Math.random(),
        ...newUserData,
      },
    ]),
  );

  return res.status(201).json({
    message: "New user is created!",
    data: newUserData,
  });
});

// delete a user with it's /:id
router.delete("/:id", async (req, res) => {
  const userId = req?.params?.id;

  const usersData = await getParsedData("../db/users.json");

  const userFound = usersData?.find((usr) => usr?.id === Number(userId));
  if (!userFound) {
    return res.status(404).json({
      message: "User not found with this id",
    });
  }

  const updtedUserList = usersData?.filter((usr) => usr?.id !== Number(userId));

  await fs.writeFile(usersDbPath, JSON.stringify(updtedUserList));

  return res.status(204).json({
    message: "User deleted successfully",
  });
});

export default router;
