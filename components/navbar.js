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
import { IoLogoGithub, IoLogoInstagram } from 'react-icons/io5'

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
            spacing={{ md: 1, lg: 2.5 }}
            whiteSpace="nowrap"
          >
            <Link href="#about" px={2} py={1} fontSize="sm" color={linkColor}>
              About
            </Link>
            <Link href="#projects" px={2} py={1} fontSize="sm" color={linkColor}>
              Projects
            </Link>
            <Link href="#skills" px={2} py={1} fontSize="sm" color={linkColor}>
              Skills
            </Link>
            <Link
              href="#activities"
              px={2}
              py={1}
              fontSize="sm"
              color={linkColor}
            >
              Activities
            </Link>
            <Link href="#journey" px={2} py={1} fontSize="sm" color={linkColor}>
              Journey
            </Link>
            <Link href="#contact" px={2} py={1} fontSize="sm" color={linkColor}>
              Contact
            </Link>
            <Link
              href="https://github.com/kimyewon25"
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
              <IoLogoGithub />
              GitHub
            </Link>
            <Link
              href="https://www.instagram.com/ye.onia"
              target="_blank"
              rel="noopener noreferrer"
              display={{ base: 'none', xl: 'inline-flex' }}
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
                  02 · About
                </MenuItem>
                <MenuItem as={Link} href="#projects">
                  03 · Projects
                </MenuItem>
                <MenuItem as={Link} href="#skills">
                  04 · Skills &amp; Certifications
                </MenuItem>
                <MenuItem as={Link} href="#activities">
                  05 · Activities &amp; Leadership
                </MenuItem>
                <MenuItem as={Link} href="#journey">
                  06 · Journey
                </MenuItem>
                <MenuItem as={Link} href="#contact">
                  07 · Contact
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
