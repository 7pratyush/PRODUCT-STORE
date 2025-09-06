import { useColorModeValue } from '@/components/ui/color-mode';
import { useProductStore } from '../store/product.js';
import { Box, Button, Container, Heading, Input, VStack } from '@chakra-ui/react';
import { toaster } from "@/components/ui/toaster"
import React from 'react'

export const CreatePage = () => {
  const [newProduct, setNewProduct] = React.useState({
    name: "",
    price: "",
    image: ""
  });

  const { createProduct } = useProductStore();

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    if (!success) {
      toaster.create({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true
      })
    } else {
      toaster.create({
        title: "Success",
        description: message,
        status: "succes",
        isClosable: true
      });
    } 
    setNewProduct({ name: "", price: "", image: "" })
  };

  return (
    <Container maxW={"640px"}>
      <VStack spacing={8}>
        <Heading as={"h1"} size={"4xl"} textAlign={"center"} mb={8}>
          Create New Product
        </Heading>

        <Box 
          w={"full"} bg={useColorModeValue("white", "gray.800")}
          p={6} rounded={"lg"} shadow={"md"}
        >
          <VStack spacing={4}>
            <Input 
              placeholder="Product Name"
              border="1px solid"
              borderColor={useColorModeValue("gray.200", "gray.600")}
              _focus={{borderColor: useColorModeValue("blue.500", "blue.300")}}
              name="name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            />
            <Input 
              placeholder="Price"
              border="1px solid"
              borderColor={useColorModeValue("gray.200", "gray.600")}
              _focus={{borderColor: useColorModeValue("blue.500", "blue.300")}}
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
            />
            <Input 
              placeholder="Image URL"
              border="1px solid"
              borderColor={useColorModeValue("gray.200", "gray.600")}
              _focus={{borderColor: useColorModeValue("blue.500", "blue.300")}}
              name="image"
              value={newProduct.image}
              onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
            />
            
            <Button w={"full"} bg={"blue.400"} onClick={handleAddProduct}>
              Add Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  )
};
