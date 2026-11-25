import Logo from './logo'
import {
  Box,
  Link,
  HStack,
  Heading,
  Flex,
  Menu,
  MenuItem,
  MenuList,
  MenuButton,
  IconButton,
  useColorModeValue
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import ThemeToggleButton from './theme-toggle-button'
import { IoLogoInstagram } from 'react-icons/io5'

const NavBar = props => {
  const linkColor = useColorModeValue('gray.800', 'whiteAlpha.900')

  return (
    <Box
      position="fixed"
      as="nav"
      w="100%"
      bg={useColorModeValue('#ffffff40', '#14171c75')}
      css={{ backdropFilter: 'blur(10px)' }}
      zIndex={10}
      {...props}
    >
      <Flex
        w="100%"
        maxW="1280px"
        mx="auto"
        px={{ base: 4, md: 8, lg: 12 }}
        h="56px"
        align="center"
        justify="space-between"
        wrap="nowrap"
      >
        <Flex align="center" flexShrink={0}>
          <Heading as="h1" size="md" letterSpacing="tighter" whiteSpace="nowrap">
            <Logo />
          </Heading>

          <HStack
            as="nav"
            display={{ base: 'none', md: 'flex' }}
            ml={{ md: 4, lg: 8 }}
            spacing={{ md: 1, lg: 3 }}
            whiteSpace="nowrap"
          >
            <Link href="#about" px={2} py={1} fontSize="sm" color={linkColor}>
              About
            </Link>
            <Link href="#bio" px={2} py={1} fontSize="sm" color={linkColor}>
              Bio
            </Link>
            <Link href="#projects" px={2} py={1} fontSize="sm" color={linkColor}>
              Project
            </Link>
            <Link href="#language" px={2} py={1} fontSize="sm" color={linkColor}>
              Language
            </Link>
            <Link
              href="#certifications"
              px={2}
              py={1}
              fontSize="sm"
              color={linkColor}
            >
              Certifications
            </Link>
            <Link
              href="https://www.instagram.com/ye.onia"
              target="_blank"
              rel="noopener noreferrer"
              display="inline-flex"
              alignItems="center"
              style={{ gap: 4 }}
              px={2}
              py={1}
              fontSize="sm"
              color={linkColor}
            >
              <IoLogoInstagram />
              Instagram
            </Link>
          </HStack>
        </Flex>

        <Flex align="center" flexShrink={0}>
          <ThemeToggleButton />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu isLazy id="navbar-menu">
              <MenuButton
                as={IconButton}
                size="sm"
                icon={<HamburgerIcon />}
                variant="outline"
                aria-label="Options"
              />
              <MenuList>
                <MenuItem as={Link} href="#about">
                  About
                </MenuItem>
                <MenuItem as={Link} href="#bio">
                  Bio &amp; Activities
                </MenuItem>
                <MenuItem as={Link} href="#projects">
                  Featured Project
                </MenuItem>
                <MenuItem as={Link} href="#language">
                  Language
                </MenuItem>
                <MenuItem as={Link} href="#certifications">
                  Certifications
                </MenuItem>
                <MenuItem as={Link} href="#web">
                  On the web
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>
        </Flex>
      </Flex>
    </Box>
  )
}

export default NavBar
