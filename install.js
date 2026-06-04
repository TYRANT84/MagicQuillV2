module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    // 1. Install PyTorch with system-specific CUDA/MPS/CPU support
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "."
        }
      }
    },
    // 2. Install remaining requirements (excluding torch, torchaudio, torchvision to prevent overwrite)
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: ".",
        message: [
          "uv pip install accelerate datasets diffusers easydict einops fastapi gradio==5.4.0 huggingface_hub numpy opencv-python peft pillow protobuf requests safetensors scikit-image scipy git+https://github.com/facebookresearch/segment-anything.git sentencepiece spaces tqdm transformers uvicorn ./gradio_magicquillv2-0.0.1-py3-none-any.whl"
        ]
      }
    },
    // 3. Download Model weights from Hugging Face
    {
      method: "shell.run",
      params: {
        message: 'hf download LiuZichen/MagicQuillV2-models --exclude "*DS_Store" --exclude "*.md" --local-dir models'
      }
    }
  ]
}
