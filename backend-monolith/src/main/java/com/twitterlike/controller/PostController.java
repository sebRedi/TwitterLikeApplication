package com.twitterlike.controller;

import java.util.List;

import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.twitterlike.dto.CreatePostRequest;
import com.twitterlike.model.Post;
import com.twitterlike.service.PostService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @GetMapping("/stream")
    public List<Post> getStream() {
        return postService.getAllPosts();
    }

    @GetMapping("/posts")
    public List<Post> getPosts() {
        return postService.getAllPosts();
    }

    @PostMapping("/posts")
    public Post createPost(@Valid @RequestBody CreatePostRequest request,
                        @org.springframework.security.core.annotation.AuthenticationPrincipal Jwt jwt) {

        String authorId = jwt.getSubject();

        String authorName = request.getAuthorName();

        if (authorName == null || authorName.isBlank()) {
            authorName = jwt.getClaimAsString("nickname");
        }

        if (authorName == null || authorName.isBlank()) {
            authorName = jwt.getSubject();
        }

        return postService.createPost(
                authorId,
                authorName,
                request.getContent()
        );
    }
}