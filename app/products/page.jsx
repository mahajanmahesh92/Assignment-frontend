// "use client";

// import { useEffect, useState } from "react";
// import useProductsStore from "../src/store/productsStore";
// import { useRouter } from "next/navigation";
// import {
//   Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
//   Paper, TextField, Button, Pagination, Box, Typography
// } from "@mui/material";

// export default function ProductsPage() {
//   const fetchProducts = useProductsStore((state) => state.fetchProducts);
//   const products = useProductsStore((state) => state.products);
//   const total = useProductsStore((state) => state.total);
//   const limit = useProductsStore((state) => state.limit);
//   const page = useProductsStore((state) => state.page);

//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");

//   const router = useRouter();
//   const totalPages = Math.ceil(total / limit);

//   // 🔍 Debounce search
//   useEffect(() => {
//     const handler = setTimeout(() => {
//       setDebouncedSearch(search);
//     }, 500);

//     return () => clearTimeout(handler);
//   }, [search]);

//   // 📦 Fetch products
//   useEffect(() => {
//     fetchProducts(page, debouncedSearch);
//   }, [page, debouncedSearch]);

//   const handleSearchChange = (e) => {
//  setSearch(e.target.value.toLowerCase());
//   };

//   const handlePageChange = (event, value) => {
//     fetchProducts(value - 1, debouncedSearch);
//   };

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         Products List
//       </Typography>

//       <TextField
//         label="Search Products"
//         variant="outlined"
//         fullWidth
//         value={search}
//         onChange={handleSearchChange}
//         sx={{ mb: 3 }}
//       />

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Title</TableCell>
//               <TableCell>Category</TableCell>
//               <TableCell>Price</TableCell>
//               <TableCell>Rating</TableCell>
//               <TableCell>Stock</TableCell>
//               <TableCell>Action</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {products.map((product) => (
//               <TableRow key={product.id}>
//                 <TableCell>{product.title}</TableCell>
//                 <TableCell>{product.category}</TableCell>
//                 <TableCell>${product.price}</TableCell>
//                 <TableCell>{product.rating}</TableCell>
//                 <TableCell>{product.stock}</TableCell>
//                 <TableCell>
//                   <Button
//                     variant="contained"
//                     size="small"
//                     onClick={() => router.push(`/products/${product.category}`)}
//                   >
//                     View
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}

//             {products.length === 0 && (
//               <TableRow>
//                 <TableCell colSpan={6} align="center">
//                   No products found
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
//         <Pagination
//           count={totalPages}
//           page={page + 1}
//           onChange={handlePageChange}
//           color="primary"
//         />
//       </Box>
//     </Box>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Pagination,
  Box,
  Button,
} from "@mui/material";
import { useRouter } from "next/navigation";
import useProductsStore from "../src/store/productsStore";

const categories = [
  "",
  "smartphones",
  "laptops",
  "fragrances",
  "skincare",
  "groceries",
  "home-decoration",
];

export default function ProductsPage() {
  const { products, total, limit, page, fetchProducts } = useProductsStore();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const totalPages = Math.ceil(total / limit);

  // 🔍 Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search.toLowerCase());
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  // 📦 Fetch products
  useEffect(() => {
    fetchProducts(page, debouncedSearch, category);
  }, [page, debouncedSearch, category]);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          label="Search Products"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card>
              <CardMedia
                component="img"
                height="160"
                image={product.thumbnail}
                alt={product.title}
              />
              <CardContent>
                <Typography variant="h6">{product.title}</Typography>
                <Typography>₹ {product.price}</Typography>
                <Typography variant="body2">
                  Category: {product.category}
                </Typography>
                <Typography variant="body2">
                  Rating: {product.rating}
                </Typography>

                <Button
                  fullWidth
                  sx={{ mt: 2 }}
                  variant="contained"
                  onClick={() => router.push(`/products/${product.id}`)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination
          count={totalPages}
          page={page + 1}
          onChange={(e, val) =>
            fetchProducts(val - 1, debouncedSearch, category)
          }
        />
      </Box>
    </Box>
  );
}
