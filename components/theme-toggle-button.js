import { motion } from 'framer-motion'
import { Box, Flex, useColorMode, useColorModeValue } from '@chakra-ui/react'
import { IoSunny, IoMoon } from 'react-icons/io5'

const ThemeToggleButton = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'

  const trackBg = useColorModeValue(
    'rgba(49, 151, 149, 0.14)',
    'rgba(129, 230, 217, 0.14)'
  )
  const trackBorder = useColorModeValue(
    'rgba(49, 151, 149, 0.32)',
    'rgba(129, 230, 217, 0.34)'
  )
  const inactiveIconColor = useColorModeValue(
    'rgba(45, 55, 72, 0.45)',
    'rgba(255, 255, 255, 0.4)'
  )

  return (
    <Box
      as="button"
      type="button"
      aria-label="Toggle theme"
      onClick={toggleColorMode}
      position="relative"
      display="inline-flex"
      alignItems="center"
      w="64px"
      h="32px"
      p="3px"
      borderRadius="full"
      bg={trackBg}
      borderWidth="1px"
      borderColor={trackBorder}
      cursor="pointer"
      verticalAlign="middle"
      transition="background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease"
      _hover={{
        boxShadow: isDark
          ? '0 0 12px rgba(129, 230, 217, 0.28)'
          : '0 0 10px rgba(49, 151, 149, 0.22)'
      }}
      _focusVisible={{
        outline: 'none',
        boxShadow: '0 0 0 2px #81e6d9'
      }}
    >
      {/* 배경 양끝 비활성 아이콘 */}
      <Flex
        w="100%"
        px="6px"
        align="center"
        justify="space-between"
        color={inactiveIconColor}
        pointerEvents="none"
      >
        <IoSunny size={13} />
        <IoMoon size={12} />
      </Flex>

      {/* 슬라이딩 썸(Thumb) */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
        style={{
          position: 'absolute',
          top: '3px',
          left: isDark ? '35px' : '3px',
          width: '24px',
          height: '24px',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isDark
            ? 'linear-gradient(135deg, #81e6d9 0%, #38b2ac 100%)'
            : 'linear-gradient(135deg, #fbd38d 0%, #f6ad55 100%)',
          color: isDark ? '#0d1518' : '#744210',
          boxShadow: isDark
            ? '0 2px 8px rgba(129, 230, 217, 0.45)'
            : '0 2px 6px rgba(246, 173, 85, 0.45)'
        }}
      >
        <motion.span
          key={colorMode}
          initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', alignItems: 'center' }}
        >
          {isDark ? <IoMoon size={13} /> : <IoSunny size={14} />}
        </motion.span>
      </motion.div>
    </Box>
  )
}

export default ThemeToggleButton
