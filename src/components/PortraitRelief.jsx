import { useEffect, useRef, useState } from 'react';

const vertexShaderSource = `#version 300 es
in vec3 aPosition;
in vec2 aUv;
uniform sampler2D uPortrait;
uniform vec2 uScale;
uniform vec2 uTilt;
out vec2 vUv;

void main() {
  vec4 pixel = texture(uPortrait, aUv);
  float brightness = dot(pixel.rgb, vec3(0.299, 0.587, 0.114));
  float depth = (brightness - 0.15) * 0.22;
  float angleX = uTilt.x;
  float angleY = uTilt.y;
  vec3 point = vec3(aPosition.xy, depth);
  point = vec3(point.x, point.y * cos(angleX) - point.z * sin(angleX), point.y * sin(angleX) + point.z * cos(angleX));
  point = vec3(point.x * cos(angleY) + point.z * sin(angleY), point.y, -point.x * sin(angleY) + point.z * cos(angleY));
  gl_Position = vec4(point.x * uScale.x, point.y * uScale.y, point.z * 0.1, 1.0);
  vUv = aUv;
}`;

const fragmentShaderSource = `#version 300 es
precision highp float;
uniform sampler2D uPortrait;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;

float luminanceAt(vec2 uv) {
  vec3 color = texture(uPortrait, clamp(uv, 0.0, 1.0)).rgb;
  return dot(color, vec3(0.299, 0.587, 0.114));
}

void main() {
  vec4 pixel = texture(uPortrait, vUv);
  if (pixel.a < 0.035) discard;

  float left = luminanceAt(vUv - vec2(uTexel.x, 0.0));
  float right = luminanceAt(vUv + vec2(uTexel.x, 0.0));
  float down = luminanceAt(vUv - vec2(0.0, uTexel.y));
  float up = luminanceAt(vUv + vec2(0.0, uTexel.y));
  vec3 normal = normalize(vec3((left - right) * 1.8, (down - up) * 1.8, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.65, 1.0));
  float shading = 0.82 + max(dot(normal, light), 0.0) * 0.28;
  outColor = vec4(pixel.rgb * shading, pixel.a);
}`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to allocate a portrait shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Unable to compile the portrait shader: ${message}`);
  }

  return shader;
}

function createGeometry(gl, columns, rows) {
  const positions = new Float32Array((columns + 1) * (rows + 1) * 3);
  const uvs = new Float32Array((columns + 1) * (rows + 1) * 2);
  const indices = new Uint16Array(columns * rows * 6);
  let positionIndex = 0;
  let uvIndex = 0;
  let index = 0;

  for (let row = 0; row <= rows; row += 1) {
    const v = 1 - row / rows;
    for (let column = 0; column <= columns; column += 1) {
      const u = column / columns;
      positions[positionIndex++] = u - 0.5;
      positions[positionIndex++] = v - 0.5;
      positions[positionIndex++] = 0;
      uvs[uvIndex++] = u;
      uvs[uvIndex++] = v;
    }
  }

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const topLeft = row * (columns + 1) + column;
      const topRight = topLeft + 1;
      const bottomLeft = topLeft + columns + 1;
      const bottomRight = bottomLeft + 1;
      indices[index++] = topLeft;
      indices[index++] = bottomLeft;
      indices[index++] = topRight;
      indices[index++] = topRight;
      indices[index++] = bottomLeft;
      indices[index++] = bottomRight;
    }
  }

  const createBuffer = (target, data) => {
    const buffer = gl.createBuffer();
    if (!buffer) throw new Error('Unable to allocate portrait geometry.');
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return buffer;
  };

  return {
    position: createBuffer(gl.ARRAY_BUFFER, positions),
    uv: createBuffer(gl.ARRAY_BUFFER, uvs),
    index: createBuffer(gl.ELEMENT_ARRAY_BUFFER, indices),
    indexCount: indices.length,
  };
}

export default function PortraitRelief({ image, alt }) {
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });

    if (!canvas || !gl) {
      console.error('WebGL 2 is unavailable; showing the flat portrait fallback.');
      return undefined;
    }

    let program;
    let texture;
    let geometry;
    let animationFrame = 0;
    let disposed = false;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let scaleX = 1;
    let scaleY = 1;
    let imageElement;

    const draw = () => {
      if (disposed || !program || !texture || !geometry) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(gl.getUniformLocation(program, 'uScale'), scaleX, scaleY);
      gl.uniform2f(gl.getUniformLocation(program, 'uTilt'), tiltX, tiltY);
      gl.drawElements(gl.TRIANGLES, geometry.indexCount, gl.UNSIGNED_SHORT, 0);
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      cancelAnimationFrame(animationFrame);
      setIsReady(false);
    };

    try {
      const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
      const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
      program = gl.createProgram();
      if (!program) throw new Error('Unable to allocate the portrait render program.');
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(`Unable to link the portrait render program: ${gl.getProgramInfoLog(program)}`);
      }

      geometry = createGeometry(gl, 96, 128);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, geometry.position);
      const positionLocation = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, geometry.uv);
      const uvLocation = gl.getAttribLocation(program, 'aUv');
      gl.enableVertexAttribArray(uvLocation);
      gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, geometry.index);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      texture = gl.createTexture();
      if (!texture) throw new Error('Unable to allocate the portrait texture.');
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(program, 'uPortrait'), 0);

      imageElement = new Image();
      imageElement.decoding = 'async';
      imageElement.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imageElement);
        gl.uniform2f(
          gl.getUniformLocation(program, 'uTexel'),
          1 / imageElement.naturalWidth,
          1 / imageElement.naturalHeight,
        );
        setIsReady(true);
        draw();
      };
      imageElement.onerror = () => console.error(`Unable to load the 3D portrait image: ${image}`);
      imageElement.src = image;

      const resize = () => {
        if (disposed) return;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
        const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        const aspect = width / height;
        scaleY = Math.min(1.88, 1.88 * aspect / 0.742);
        scaleX = scaleY * 0.742 / aspect;
        draw();
      };

      const animateTilt = () => {
        tiltX += (targetTiltX - tiltX) * 0.15;
        tiltY += (targetTiltY - tiltY) * 0.15;
        draw();
        if (Math.abs(targetTiltX - tiltX) > 0.001 || Math.abs(targetTiltY - tiltY) > 0.001) {
          animationFrame = requestAnimationFrame(animateTilt);
        }
      };

      const handlePointerMove = (event) => {
        const bounds = canvas.getBoundingClientRect();
        targetTiltY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.24;
        targetTiltX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -0.08;
        cancelAnimationFrame(animationFrame);
        animationFrame = requestAnimationFrame(animateTilt);
      };

      const handlePointerLeave = () => {
        targetTiltX = 0;
        targetTiltY = 0;
        cancelAnimationFrame(animationFrame);
        animationFrame = requestAnimationFrame(animateTilt);
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      resize();
      canvas.addEventListener('webglcontextlost', handleContextLost);
      canvas.addEventListener('pointermove', handlePointerMove);
      canvas.addEventListener('pointerleave', handlePointerLeave);

      return () => {
        disposed = true;
        resizeObserver.disconnect();
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('pointermove', handlePointerMove);
        canvas.removeEventListener('pointerleave', handlePointerLeave);
        imageElement?.removeAttribute('src');
        cancelAnimationFrame(animationFrame);
        if (texture) gl.deleteTexture(texture);
        if (program) gl.deleteProgram(program);
        if (geometry) {
          gl.deleteBuffer(geometry.position);
          gl.deleteBuffer(geometry.uv);
          gl.deleteBuffer(geometry.index);
        }
      };
    } catch (error) {
      console.error('Unable to initialize the 3D portrait; showing the flat portrait fallback.', error);
      if (texture) gl.deleteTexture(texture);
      if (program) gl.deleteProgram(program);
      if (geometry) {
        gl.deleteBuffer(geometry.position);
        gl.deleteBuffer(geometry.uv);
        gl.deleteBuffer(geometry.index);
      }
      return undefined;
    }
  }, [image]);

  return (
    <div className={`portrait-relief${isReady ? ' is-ready' : ''}`} role="img" aria-label={alt}>
      <img className="portrait-relief-fallback" src={image} alt="" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
