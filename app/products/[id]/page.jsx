


"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
} from "@mui/material";
import Link from "next/link";

export default function ProductDetail({ params }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${params.id}`)
      .then((res) => setProduct(res.data));
  }, [params.id]);

  if (!product) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <Button component={Link} href="/products" sx={{ mb: 3 }}>
        ← Back to Products
      </Button>

      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              image={product.thumbnail}
              height="350"
            />
          </Card>
        </Grid>

        {/* Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4">{product.title}</Typography>
          <Typography sx={{ mt: 1 }}>{product.description}</Typography>
          <Typography sx={{ mt: 2 }}>Price: ₹ {product.price}</Typography>
          <Typography>Category: {product.category}</Typography>
          <Typography>Rating: {product.rating}</Typography>
          <Typography>Stock: {product.stock}</Typography>
          <Typography>Brand: {product.brand}</Typography>
           <Button variant="contained" component={Link} href="/products">
        Back to Products
      </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
