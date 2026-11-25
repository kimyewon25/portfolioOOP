import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export function loadGLTFModel(
  scene,
  glbPath,
  options = { receiveShadow: true, castShadow: true },
  onProgress
) {
  const { receiveShadow, castShadow } = options

  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader()

    loader.load(
      glbPath,
      gltf => {
        const obj = gltf.scene
        obj.name = 'bunny'

        // Normalize model size & position cleanly on the ground plane (y = -1.35)
        const box = new THREE.Box3().setFromObject(obj)
        const size = new THREE.Vector3()
        const center = new THREE.Vector3()
        box.getSize(size)
        box.getCenter(center)

        const maxDim = Math.max(size.x, size.y, size.z) || 1
        const targetHeight = 2.4
        const scaleFactor = targetHeight / maxDim
        obj.scale.setScalar(scaleFactor)

        const scaledBox = new THREE.Box3().setFromObject(obj)
        const scaledCenter = new THREE.Vector3()
        scaledBox.getCenter(scaledCenter)

        const groundY = -1.15
        obj.position.x = -scaledCenter.x
        obj.position.z = -scaledCenter.z
        obj.position.y = groundY - scaledBox.min.y

        obj.traverse(child => {
          if (child.isMesh) {
            child.castShadow = castShadow
            child.receiveShadow = receiveShadow
            if (child.material) {
              if (child.material.map) {
                child.material.map.colorSpace = THREE.SRGBColorSpace
              }
              child.material.needsUpdate = true
            }
          }
        })

        scene.add(obj)
        resolve(obj)
      },
      xhr => {
        if (onProgress && xhr.total) {
          onProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)))
        }
      },
      error => {
        reject(error)
      }
    )
  })
}
