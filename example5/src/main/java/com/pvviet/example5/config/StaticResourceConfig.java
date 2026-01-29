package com.pvviet.example5.config;

import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {

    @Value("${project.image}")
    private String imagePath;

    @Override
    public void addResourceHandlers(@NonNull ResourceHandlerRegistry registry) {
        String p = imagePath == null ? "images/" : imagePath;
        // Resolve to absolute path and normalize separators (use '/' for resource
        // location)
        String absolute = Paths.get(p).toAbsolutePath().toString().replace("\\", "/");
        if (!absolute.endsWith("/")) {
            absolute = absolute + "/";
        }
        String location = "file:" + absolute;
        registry.addResourceHandler("/images/**")
                .addResourceLocations(location);
    }
}
