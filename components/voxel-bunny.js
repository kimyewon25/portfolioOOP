import { useState, useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { loadGLTFModel } from '../lib/model'
import { BunnySpinner, BunnyContainer } from './voxel-bunny-loader'

function easeOutCirc(x) {
  return Math.sqrt(1 - Math.pow(x - 1, 4))
}

const VoxelBunny = () => {
  const refContainer = useRef()
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const refRenderer = useRef()

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const urlBunnyGLB = `${basePath}/bunny.glb`

  const handleWindowResize = useCallback(() => {
    const { current: renderer } = refRenderer
    const { current: container } = refContainer
    if (container && renderer) {
      const scW = container.clientWidth
      const scH = container.clientHeight
      renderer.setSize(scW, scH)
    }
  }, [])

  useEffect(() => {
    const { current: container } = refContainer
    if (!container) return

    let req = null
    let mounted = true

    const scW = container.clientWidth
    const scH = container.clientHeight

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(scW, scH)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)
    refRenderer.current = renderer

    const scene = new THREE.Scene()

    const target = new THREE.Vector3(0, 0.05, 0)
    const initialCameraPosition = new THREE.Vector3(
      20 * Math.sin(0.2 * Math.PI),
      8,
      20 * Math.cos(0.2 * Math.PI)
    )

    const scale = 3.6
    const camera = new THREE.OrthographicCamera(
      -scale,
      scale,
      scale,
      -scale,
      0.01,
      50000
    )
    camera.position.copy(initialCameraPosition)
    camera.lookAt(target)

    // Warm studio lighting tailored for PBR textured GLB + soft ground shadow
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight(0xfff8f0, 0xd8cfc4, 0.9)
    hemiLight.position.set(0, 20, 0)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0xfffaf0, 1.6)
    dirLight.position.set(8, 16, 10)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    dirLight.shadow.camera.near = 0.5
    dirLight.shadow.camera.far = 40
    dirLight.shadow.camera.left = -4
    dirLight.shadow.camera.right = 4
    dirLight.shadow.camera.top = 4
    dirLight.shadow.camera.bottom = -4
    dirLight.shadow.bias = -0.0005
    scene.add(dirLight)

    // Soft contact shadow receiver plane under the bunny
    const shadowPlaneGeo = new THREE.PlaneGeometry(6, 6)
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.22 })
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat)
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -1.15
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.2
    controls.enablePan = false
    controls.minZoom = 0.75
    controls.maxZoom = 1.8
    controls.target = target

    let frame = 0
    const animate = () => {
      req = requestAnimationFrame(animate)

      frame = frame <= 100 ? frame + 1 : frame

      if (frame <= 100) {
        const p = initialCameraPosition
        const rotSpeed = -easeOutCirc(frame / 120) * Math.PI * 20

        camera.position.y = 8
        camera.position.x =
          p.x * Math.cos(rotSpeed) + p.z * Math.sin(rotSpeed)
        camera.position.z =
          p.z * Math.cos(rotSpeed) - p.x * Math.sin(rotSpeed)
        camera.lookAt(target)
      } else {
        controls.update()
      }

      renderer.render(scene, camera)
    }

    loadGLTFModel(
      scene,
      urlBunnyGLB,
      {
        receiveShadow: true,
        castShadow: true
      },
      pct => {
        if (mounted) setProgress(pct)
      }
    )
      .then(() => {
        if (!mounted) return
        setLoading(false)
        animate()
      })
      .catch(err => {
        console.error('Failed to load bunny.glb:', err)
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
      if (req) cancelAnimationFrame(req)
      controls.dispose()
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [urlBunnyGLB])

  useEffect(() => {
    window.addEventListener('resize', handleWindowResize, false)
    return () => {
      window.removeEventListener('resize', handleWindowResize, false)
    }
  }, [handleWindowResize])

  return (
    <BunnyContainer ref={refContainer}>
      {loading && <BunnySpinner progress={progress} />}
    </BunnyContainer>
  )
}

export default VoxelBunny
