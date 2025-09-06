import { CgAddR } from "react-icons/cg";
import { Button, Container, Flex, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom';
import { useColorMode } from "./ui/color-mode";
import { FaMoon, FaSun } from "react-icons/fa";

export const Navbar = () => {
    const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Container maxW={"1140px"} px={4}>
        <Flex
            h={16}
            alignItems={"center"}
            justifyContent={"space-between"}
            flexDir={{
            base: "column",
            sm: "row"
            }}
        >
            <Text
                fontSize={{ base: "22px", sm: "28px" }}
                fontWeight={"bold"}
                textTransform={"uppercase"}
                textAlign={"center"}
                backgroundImage="linear-gradient(to right, var(--chakra-colors-cyan-400), var(--chakra-colors-blue-500))"
                backgroundClip="text"
            >
                <Link to={"/"}>Product Store 🛒</Link>
            </Text>

            <HStack spacing={2} alignItems={"center"}>
                <Link to={"/create"}>
                    <Button>
                        <CgAddR fontSize={20}/>
                    </Button>
                </Link>
                <Button onClick={toggleColorMode}>
                    {colorMode === "light" ? <FaMoon size={20}/> : <FaSun size={20}/>}
                </Button>
            </HStack>

        </Flex>
    </Container>
  )
}
