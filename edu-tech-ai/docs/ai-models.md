# AI Models

## Personality Predictor
- **Model**: RandomForest placeholder, soon to be replaced by LightGBM/TF model trained on aptitude data.
- **Features**: 10-question vector.
- **Output**: Trait label + confidence + probability map.

## Career Recommender
- **Pipeline**: 32-d vector search via FAISS + XGBoost ranking.
- **Data Sources**: Student interests, personality, historical success metrics.
- **Response**: Career path label with supporting recommendations.

## NLP Chat Engine
- **Provider**: GPT-5.1-Codex-Mini or Gemini via HTTP proxy.
- **Features**: Conversational memory, session metadata, streaming planned for future.

## Emotion Analyzer
- **Model**: HuggingFace BERT (nlptown/bert-base-multilingual-uncased-sentiment) tuned for tone detection.
- **Usage**: Detect emotional tone from short prompts for mentor alerts.
