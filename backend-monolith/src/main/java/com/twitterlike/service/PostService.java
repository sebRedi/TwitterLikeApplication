package com.twitterlike.service;

import com.twitterlike.model.Post;
import com.twitterlike.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public Post createPost(String authorId, String authorName, String content) {
        Post post = new Post(
                authorId,
                authorName,
                content,
                LocalDateTime.now()
        );
        return postRepository.save(post);
    }

    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }
}