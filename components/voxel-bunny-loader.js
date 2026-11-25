import { forwardRef } from 'react'
import { Box, Spinner, Text, VStack } from '@chakra-ui/react'

export const BunnySpinner = ({ progress }) => (
  <VStack
    position="absolute"
    left="50%"
    top="50%"
    transform="translate(-50%, -50%)"
    spacing={2}
  >
    <Spinner size="xl" color="teal.400" thickness="3px" />
    {typeof progress === 'number' && progress > 0 && progress < 100 && (
      <Text fontSize="xs" opacity={0.7}>
        {progress}%
      </Text>
    )}
  </VStack>
)

export const BunnyContainer = forwardRef(({ children }, ref) => (
  <Box
    ref={ref}
    className="voxel-bunny"
    m="auto"
    mt={['-15px', '-40px', '-55px']}
    mb={['-35px', '-80px', '-110px']}
    w={[240, 380, 480]}
    h={[240, 380, 480]}
    position="relative"
    cursor="grab"
    _active={{ cursor: 'grabbing' }}
  >
    {children}
  </Box>
))

BunnyContainer.displayName = 'BunnyContainer'

const Loader = () => {
  return (
    <BunnyContainer>
      <BunnySpinner />
    </BunnyContainer>
  )
}

export default Loader
