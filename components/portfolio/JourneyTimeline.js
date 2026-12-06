import { Box } from '@chakra-ui/react'
import { BioGroup, BioItem } from '../bio'

const JourneyTimeline = ({ steps }) => (
  <Box>
    {steps.map(step => {
      const model =
        typeof step?.toDisplayModel === 'function'
          ? step.toDisplayModel()
          : step
      return (
        <BioGroup key={model.id} year={model.stepLabel}>
          <BioItem>
            <strong>{model.heading}</strong> — {model.description}
          </BioItem>
        </BioGroup>
      )
    })}
  </Box>
)

export default JourneyTimeline
