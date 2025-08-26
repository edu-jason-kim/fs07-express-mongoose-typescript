import express from "express";
import { connect, model, Schema } from "mongoose";

const app = express();
app.use(express.json());

// Mongo DB
const MONGO_URI =
  "mongodb://root:example@localhost:27017/myapp?authSource=admin";

connect(MONGO_URI)
  .then(() => console.log("MONGO_DB에 연결되었습니다."))
  .catch((error) => console.log("MONGO_DB 연결 오류: ", error));

interface IUser {
  name: string;
  email: string;
  gender: string;
  avatar?: string;
}

// 스키마 - 규칙
const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  gender: { type: String, required: true },
  avatar: { type: String },
});

// 모델 - 데이터베이스 접근
const User = model<IUser>("User", userSchema);

app.post("/api/users", async (req, res) => {
  const { name, email, gender } = req.body;

  // document객체 - mongodb에서 데이터 한개의 단위
  const newUser = new User({ name, email, gender });

  const savedUser = await newUser.save();

  res.status(201).json(savedUser);
});

app.get("/api/users", async (req, res) => {
  const users = await User.find();

  res.status(201).json(users);
});

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(3000, () => {
  console.log("app is running at port: 3000");
});
