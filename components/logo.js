import Link from 'next/link'
import { Text, useColorModeValue } from '@chakra-ui/react'
import styled from '@emotion/styled'

const LogoBox = styled.span`
  font-weight: bold;
  font-size: 18px;
  display: inline-flex;
  align-items: center;
  height: 30px;
  line-height: 20px;
  padding: 10px;

  > svg {
    transition: 200ms ease;
  }

  &:hover > svg {
    transform: rotate(20deg);
  }
`

const BunnyIcon = props => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M8.5 2C7.12 2 6 3.34 6 5v5.27A6.98 6.98 0 0 0 5 14c0 3.87 3.13 7 7 7s7-3.13 7-7c0-1.36-.39-2.63-1-3.73V5c0-1.66-1.12-3-2.5-3S13 3.34 13 5v2.18a7.1 7.1 0 0 0-2 0V5c0-1.66-1.12-3-2.5-3Zm1 10.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Zm-2.5 3c.83 0 1.5.45 1.5 1s-.67 1-1.5 1-1.5-.45-1.5-1 .67-1 1.5-1Z" />
  </svg>
)

const Logo = () => {
  return (
    <Link href="/" scroll={false}>
      <LogoBox>
        <BunnyIcon />
        <Text
          color={useColorModeValue('gray.800', 'whiteAlpha.900')}
          fontFamily="'M PLUS Rounded 1c', 'Pretendard Variable', sans-serif"
          fontWeight="bold"
          ml={2}
        >
          Yewon Kim
        </Text>
      </LogoBox>
    </Link>
  )
}

export default Logo
