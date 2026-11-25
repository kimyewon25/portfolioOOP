import Logo from './logo'
import {
  Container,
  Box,
  Link,
  Stack,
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
      <Container
        display="flex"
        p={2}
        maxW="container.md"
        wrap="wrap"
        align="center"
        justify="space-between"
      >
        <Flex align="center" mr={5}>
          <Heading as="h1" size="lg" letterSpacing={'tighter'}>
            <Logo />
          </Heading>
        </Flex>

        <Stack
          direction={{ base: 'column', md: 'row' }}
          display={{ base: 'none', md: 'flex' }}
          width={{ base: 'full', md: 'auto' }}
          alignItems="center"
          flexGrow={1}
          mt={{ base: 4, md: 0 }}
          spacing={4}
        >
          <Link href="#about" p={2} color={linkColor}>
            About
          </Link>
          <Link href="#bio" p={2} color={linkColor}>
            Bio
          </Link>
          <Link href="#projects" p={2} color={linkColor}>
            Project
          </Link>
          <Link href="#certifications" p={2} color={linkColor}>
            Certifications
          </Link>
          <Link
            href="https://www.instagram.com/ye.onia"
            target="_blank"
            rel="noopener noreferrer"
            display="inline-flex"
            alignItems="center"
            style={{ gap: 4 }}
            p={2}
            color={linkColor}
          >
            <IoLogoInstagram />
            Instagram
          </Link>
        </Stack>

        <Box flex={1} align="right">
          <ThemeToggleButton />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu isLazy id="navbar-menu">
              <MenuButton
                as={IconButton}
                icon={<HamburgerIcon />}
                variant="outline"
                aria-label="Options"
              />
              <MenuList>
                <MenuItem as={Link} href="#about">
                  About
                </MenuItem>
                <MenuItem as={Link} href="#bio">
                  Bio & Activities
                </MenuItem>
                <MenuItem as={Link} href="#projects">
                  Featured Project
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
        </Box>
      </Container>
    </Box>
  )
}

export default NavBar
