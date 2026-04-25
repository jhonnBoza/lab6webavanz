import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
  normalizePostData(postData) {
    const hashtagsRaw = postData.hashtags ?? "";
    const hashtags = Array.isArray(hashtagsRaw)
      ? hashtagsRaw
      : String(hashtagsRaw)
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0);

    return {
      title: postData.title,
      content: postData.content,
      hashtags,
      imageUrl: postData.imageUrl,
    };
  }

  async createPost(userId, postData) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    return await postRepository.create({
      ...this.normalizePostData(postData),
      user: user._id,
    });
  }

  async getPosts() {
    return await postRepository.findAll();
  }

  async getPostsByUser(userId) {
    return await postRepository.findByUser(userId);
  }

  async getPostById(postId) {
    const post = await postRepository.findById(postId);
    if (!post) {
      throw new Error("Post no encontrado");
    }

    return post;
  }

  async updatePost(postId, userId, postData) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    const post = await postRepository.update(postId, {
      ...this.normalizePostData(postData),
      user: user._id,
    });

    if (!post) {
      throw new Error("Post no encontrado");
    }

    return post;
  }

  async deletePost(postId) {
    const post = await postRepository.delete(postId);
    if (!post) {
      throw new Error("Post no encontrado");
    }
    return post;
  }
}

export default new PostService();
