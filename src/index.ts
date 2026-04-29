import express from "express";
import nunjucks from "nunjucks";
import slugify from "slugify";

import blogContent from "./blog.json" with { type: "json" };
import { BlogEntry } from "./types/blog";

import path from 'path';
import { fileURLToPath } from 'url';

const blogEntries = blogContent as BlogEntry[];
const app = express();
const __filename = fileURLToPath(import.meta.url); // get the resolved path to the file
const __dirname = path.dirname(__filename); // get the name of the directory
const publicPath = path.join(__dirname, '../public');
const port = 3000;

app.use(express.static(publicPath));

nunjucks.configure("views", {
  autoescape: true,
  express: app,
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

blogEntries.map(entry => {
    entry.createdAtReadable = convertDateToReadable(entry.createdAt);
    entry.urlSlug = slugify(entry.title, { lower: true, strict: true, trim: true });
});

app.get("/", (req, res) => {
    res.render("index.html", { blogEntries });
});

app.get("/post/:slug", (req, res) => {
  const { slug } = req.params;
  const post = blogEntries.find(b => b.urlSlug === slug);

  res.render("post.html", { post })
});

app.get("/contact.html", (req, res) => {
  res.render("contact.html");
});

function convertDateToReadable(timestamp: number): string {
  let date = new Date(timestamp * 1000);

  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return formattedDate;
}