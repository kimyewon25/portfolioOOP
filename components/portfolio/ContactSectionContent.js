import {
  Box,
  Button,
  Link,
  List,
  ListItem,
  Text,
  useColorModeValue
} from '@chakra-ui/react'
import {
  IoLogoGithub,
  IoLogoInstagram,
  IoMailOutline
} from 'react-icons/io5'

const CONTACT_ICON_MAP = {
  github: IoLogoGithub,
  email: IoMailOutline,
  instagram: IoLogoInstagram
}

const ContactSectionContent = ({ contacts, footerTitle, footerSubtitle }) => {
  const cardBorder = useColorModeValue('blackAlpha.100', 'whiteAlpha.200')
  const subTextColor = useColorModeValue('gray.600', 'whiteAlpha.700')
  const accentColor = useColorModeValue('teal.600', 'teal.200')

  return (
    <>
      <List spacing={1}>
        {contacts.map(contact => {
          const model =
            typeof contact?.toDisplayModel === 'function'
              ? contact.toDisplayModel()
              : contact
          const IconComponent =
            CONTACT_ICON_MAP[model.iconKey] || IoMailOutline

          return (
            <ListItem key={model.id}>
              <Link
                href={model.href}
                target={model.external ? '_blank' : undefined}
                rel={model.external ? 'noopener noreferrer' : undefined}
              >
                <Button
                  variant="ghost"
                  colorScheme="teal"
                  leftIcon={<IconComponent />}
                >
                  {model.handle}
                </Button>
              </Link>
            </ListItem>
          )
        })}
      </List>

      <Box mt={6} pt={4} borderTopWidth="1px" borderColor={cardBorder}>
        <Text fontSize="xs" fontWeight="bold" color={accentColor}>
          {footerTitle}
        </Text>
        <Text fontSize="xs" color={subTextColor}>
          {footerSubtitle}
        </Text>
      </Box>
    </>
  )
}

export default ContactSectionContent
