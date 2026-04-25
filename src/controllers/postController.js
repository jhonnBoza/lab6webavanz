import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
  async create(req, res) {
    try {
      const { userId } = req.params;
      const post = await postService.createPost(userId, req.body);
      res.status(201).json(post);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      let users = await userRepository.findAll();
      if (users.length === 0) {
        await userRepository.create({
          name: "William",
          lastName: "Arevalo",
          email: "earevalo@tecsup.edu.pe",
          age: 24,
          phoneNumber: "999888777",
          password: "password123",
        });
        users = await userRepository.findAll();
      }
      res.render("posts", {
        posts,
        users,
        error: req.query.error ?? "",
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createFromView(req, res) {
    try {
      const { userId, ...postData } = req.body;
      await postService.createPost(userId, postData);
      res.redirect("/posts");
    } catch (error) {
      res.redirect(`/posts?error=${encodeURIComponent(error.message)}`);
    }
  }

  async editView(req, res) {
    try {
      const post = await postService.getPostById(req.params.postId);
      const users = await userRepository.findAll();
      res.render("post-edit", {
        post,
        users,
        error: req.query.error ?? "",
      });
    } catch (error) {
      res.redirect(`/posts?error=${encodeURIComponent(error.message)}`);
    }
  }

  async updateFromView(req, res) {
    try {
      const { userId, ...postData } = req.body;
      await postService.updatePost(req.params.postId, userId, postData);
      res.redirect("/posts");
    } catch (error) {
      res.redirect(
        `/posts/${req.params.postId}/edit?error=${encodeURIComponent(error.message)}`,
      );
    }
  }

  async deleteFromView(req, res) {
    try {
      await postService.deletePost(req.params.postId);
      res.redirect("/posts");
    } catch (error) {
      res.redirect(`/posts?error=${encodeURIComponent(error.message)}`);
    }
  }
}

export default new PostController();
