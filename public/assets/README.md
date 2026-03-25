# Movie Posters Assets

This folder is for storing local movie poster images.

## How to Add Images

1. **Place your images here**: Add `.jpg`, `.png`, or `.webp` files to this directory
   - Recommended dimensions: 500x750 pixels (standard poster size)
   - File format: JPEG or PNG (WebP for better compression)
   - Max file size: 500KB per image

2. **Use images in the app**:
   - Full path: `/assets/posters/inception.jpg`
   - In imageUrl field: Use absolute path `/assets/posters/inception.jpg`

## Example Usage

When adding a movie, use the image URL:
```
/assets/posters/my-movie.jpg
```

Or use web URLs from services like:
- TMDB (The Movie Database): `https://image.tmdb.org/t/p/w500/...`
- IMDb: Direct image URLs
- Other movie databases

## Image Guidelines

- **Resolution**: 500x750px (poster) or 400x600px
- **Format**: JPG (best compression) or PNG
- **Size**: Keep under 500KB for optimal loading
- **Quality**: High quality for better display

## Folder Structure

```
/assets
  /posters         # Movie poster images
  README.md        # This file
```

Add your movie posters here and reference them by their relative paths in CineReco!
