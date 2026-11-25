import { Box, Link } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box align="center" opacity={0.45} fontSize="sm" mt={12} pb={6}>
      &copy; {new Date().getFullYear()} Yewon Kim. All Rights Reserved.
    </Box>
  );
};

export default Footer;
