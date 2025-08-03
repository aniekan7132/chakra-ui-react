import { Box, Heading, Text } from "@chakra-ui/react";

export function Header() {
  return (
    <Box pb="112px" as="section">
      <Box color="#F7F8FC" bg="6B46C1" pt="90px" pb="198px" px="32px">
        <Heading fontWeight="800" fontSize="48px">
          Simple pricing for your business
        </Heading>
        <Text fontWeight="500" fontSize="24px">
          Plan that are carefully crafted to suit your business
        </Text>
      </Box>
    </Box>
  );
}
