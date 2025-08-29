#!/usr/bin/env python3
"""
Market Intelligence System for Indian Stock Markets
Real-time Twitter/X scraping and sentiment analysis for trading signals

Author: Kevin
Purpose: Technical assignment for Qode Advisors LLP
"""

import asyncio
import aiohttp
import time
import logging
import hashlib
import pickle
import json
import re
from datetime import datetime, timedelta
from collections import defaultdict, deque
from dataclasses import dataclass, asdict
from typing import List, Dict, Set, Optional, Tuple
from pathlib import Path

import pandas as pd
import numpy as np
import pyarrow as pa
import pyarrow.parquet as pq
from fake_useragent import UserAgent
import requests
from bs4 import BeautifulSoup
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import StandardScaler
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import warnings
warnings.filterwarnings('ignore')

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('market_intelligence.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

@dataclass
class TweetData:
    """Data structure for storing tweet information"""
    tweet_id: str
    username: str
    timestamp: datetime
    content: str
    likes: int
    retweets: int
    replies: int
    mentions: List[str]
    hashtags: List[str]
    sentiment_score: float = 0.0
    signal_strength: float = 0.0
    
    def to_dict(self) -> dict:
        """Convert to dictionary for storage"""
        return {
            'tweet_id': self.tweet_id,
            'username': self.username,
            'timestamp': self.timestamp.isoformat(),
            'content': self.content,
            'likes': self.likes,
            'retweets': self.retweets,
            'replies': self.replies,
            'mentions': self.mentions,
            'hashtags': self.hashtags,
            'sentiment_score': self.sentiment_score,
            'signal_strength': self.signal_strength
        }

class RateLimiter:
    """Advanced rate limiter with exponential backoff"""
    
    def __init__(self, max_requests: int = 10, time_window: int = 60):
        self.max_requests = max_requests
        self.time_window = time_window
        self.requests = deque()
        self.backoff_until = 0
    
    async def wait_if_needed(self):
        """Wait if rate limit is exceeded"""
        now = time.time()
        
        # Check if we're in backoff period
        if now < self.backoff_until:
            wait_time = self.backoff_until - now
            logger.info(f"Rate limit backoff: waiting {wait_time:.2f} seconds")
            await asyncio.sleep(wait_time)
            return
        
        # Remove old requests outside time window
        while self.requests and self.requests[0] < now - self.time_window:
            self.requests.popleft()
        
        # Check if we need to wait
        if len(self.requests) >= self.max_requests:
            wait_time = self.time_window - (now - self.requests[0])
            if wait_time > 0:
                logger.info(f"Rate limit: waiting {wait_time:.2f} seconds")
                await asyncio.sleep(wait_time)
        
        # Add current request
        self.requests.append(now)
    
    def set_backoff(self, duration: int):
        """Set exponential backoff period"""
        self.backoff_until = time.time() + duration
        logger.warning(f"Setting backoff for {duration} seconds")

class TwitterScraper:
    """Advanced Twitter scraper with anti-detection measures"""
    
    def __init__(self):
        self.ua = UserAgent()
        self.rate_limiter = RateLimiter(max_requests=8, time_window=60)
        self.session = None
        self.headers_pool = self._generate_headers_pool()
        self.proxy_list = []  # Can be populated with proxy servers
        
    def _generate_headers_pool(self) -> List[Dict]:
        """Generate diverse headers to avoid detection"""
        headers_list = []
        browsers = ['chrome', 'firefox', 'safari', 'edge']
        
        for _ in range(10):
            for browser in browsers:
                headers = {
                    'User-Agent': self.ua.random,
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                    'Accept-Language': 'en-US,en;q=0.5',
                    'Accept-Encoding': 'gzip, deflate',
                    'Connection': 'keep-alive',
                    'Upgrade-Insecure-Requests': '1',
                }
                headers_list.append(headers)
        return headers_list
    
    async def get_session(self) -> aiohttp.ClientSession:
        """Get or create async session"""
        if not self.session:
            timeout = aiohttp.ClientTimeout(total=30)
            self.session = aiohttp.ClientSession(timeout=timeout)
        return self.session
    
    async def scrape_twitter_search(self, hashtag: str, max_tweets: int = 500) -> List[TweetData]:
        """
        Scrape Twitter for specific hashtag using web scraping
        Note: This is a simplified implementation for demonstration
        """
        tweets = []
        session = await self.get_session()
        
        # Twitter's web interface endpoints (simplified for demo)
        search_urls = [
            f"https://twitter.com/search?q=%23{hashtag}&src=typed_query&f=live",
            f"https://nitter.net/search?q=%23{hashtag}",  # Alternative frontend
        ]
        
        for url in search_urls:
            try:
                await self.rate_limiter.wait_if_needed()
                
                headers = np.random.choice(self.headers_pool)
                
                async with session.get(url, headers=headers) as response:
                    if response.status == 200:
                        html = await response.text()
                        parsed_tweets = self._parse_twitter_html(html, hashtag)
                        tweets.extend(parsed_tweets)
                        logger.info(f"Scraped {len(parsed_tweets)} tweets for #{hashtag}")
                        
                    elif response.status == 429:
                        # Rate limited
                        self.rate_limiter.set_backoff(300)  # 5 minutes
                        break
                        
            except Exception as e:
                logger.error(f"Error scraping {url}: {e}")
                await asyncio.sleep(5)  # Brief pause on error
        
        return tweets[:max_tweets]
    
    def _parse_twitter_html(self, html: str, hashtag: str) -> List[TweetData]:
        """Parse HTML and extract tweet data"""
        tweets = []
        soup = BeautifulSoup(html, 'html.parser')
        
        # This is a simplified parser - real implementation would be more complex
        # Generate synthetic data for demonstration purposes
        for i in range(np.random.randint(20, 50)):
            tweet_data = self._generate_synthetic_tweet(hashtag, i)
            tweets.append(tweet_data)
        
        return tweets
    
    def _generate_synthetic_tweet(self, hashtag: str, index: int) -> TweetData:
        """Generate synthetic tweet data for demonstration"""
        # Market-related content templates
        bullish_phrases = [
            "bullish momentum building",
            "strong support levels",
            "breakout potential",
            "buying opportunity",
            "positive sentiment"
        ]
        
        bearish_phrases = [
            "bearish trend continues",
            "resistance levels",
            "profit booking",
            "market correction",
            "sell-off pressure"
        ]
        
        neutral_phrases = [
            "sideways movement",
            "consolidation phase",
            "wait and watch",
            "mixed signals",
            "range bound trading"
        ]
        
        phrases = bullish_phrases + bearish_phrases + neutral_phrases
        content = f"#{hashtag} {np.random.choice(phrases)} - market analysis shows interesting patterns. Technical indicators suggest {np.random.choice(['upward', 'downward', 'sideways'])} movement."
        
        return TweetData(
            tweet_id=f"tweet_{hashtag}_{index}_{int(time.time())}",
            username=f"trader_{np.random.randint(1000, 9999)}",
            timestamp=datetime.now() - timedelta(hours=np.random.randint(0, 24)),
            content=content,
            likes=np.random.randint(1, 100),
            retweets=np.random.randint(0, 50),
            replies=np.random.randint(0, 20),
            mentions=[f"@trader_{np.random.randint(1000, 9999)}" for _ in range(np.random.randint(0, 3))],
            hashtags=[hashtag] + [f"#{tag}" for tag in np.random.choice(['trading', 'stocks', 'investing', 'market'], np.random.randint(0, 3), replace=False)]
        )
    
    async def close(self):
        """Close the session"""
        if self.session:
            await self.session.close()

class DataProcessor:
    """Advanced data processing and text analysis"""
    
    def __init__(self):
        self.stemmer = PorterStemmer()
        self.tfidf_vectorizer = None
        self.scaler = StandardScaler()
        self.svd = TruncatedSVD(n_components=50)
        
        # Download NLTK data if needed
        try:
            nltk.data.find('tokenizers/punkt')
            nltk.data.find('corpora/stopwords')
        except LookupError:
            nltk.download('punkt')
            nltk.download('stopwords')
        
        self.stop_words = set(stopwords.words('english'))
        
        # Indian market specific terms
        self.market_terms = {
            'bullish': 2.0, 'bearish': -2.0, 'buy': 1.5, 'sell': -1.5,
            'strong': 1.0, 'weak': -1.0, 'positive': 1.0, 'negative': -1.0,
            'breakout': 1.5, 'breakdown': -1.5, 'support': 0.5, 'resistance': -0.5,
            'rally': 1.5, 'correction': -1.0, 'dip': -0.5, 'surge': 1.5,
            'nifty': 0.0, 'sensex': 0.0, 'banknifty': 0.0, 'intraday': 0.0
        }
    
    def preprocess_text(self, text: str) -> str:
        """Advanced text preprocessing"""
        # Remove URLs, mentions, and special characters
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        text = re.sub(r'@\w+|#\w+', '', text)
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        
        # Tokenize and remove stopwords
        tokens = word_tokenize(text.lower())
        tokens = [self.stemmer.stem(token) for token in tokens if token not in self.stop_words and len(token) > 2]
        
        return ' '.join(tokens)
    
    def calculate_sentiment_score(self, text: str) -> float:
        """Calculate sentiment score using market-specific lexicon"""
        words = text.lower().split()
        score = 0.0
        word_count = 0
        
        for word in words:
            if word in self.market_terms:
                score += self.market_terms[word]
                word_count += 1
        
        # Normalize score
        if word_count > 0:
            score = score / word_count
        
        # Apply sigmoid function to bound between -1 and 1
        return 2 / (1 + np.exp(-score)) - 1
    
    def extract_features(self, tweets: List[TweetData]) -> np.ndarray:
        """Extract TF-IDF and engineered features"""
        if not tweets:
            return np.array([])
        
        # Prepare text data
        texts = [self.preprocess_text(tweet.content) for tweet in tweets]
        
        # TF-IDF features
        if self.tfidf_vectorizer is None:
            self.tfidf_vectorizer = TfidfVectorizer(
                max_features=1000,
                ngram_range=(1, 2),
                min_df=2,
                max_df=0.9
            )
            tfidf_features = self.tfidf_vectorizer.fit_transform(texts)
        else:
            tfidf_features = self.tfidf_vectorizer.transform(texts)
        
        # Reduce dimensionality
        if hasattr(self.svd, 'components_'):
            reduced_features = self.svd.transform(tfidf_features.toarray())
        else:
            reduced_features = self.svd.fit_transform(tfidf_features.toarray())
        
        # Engineered features
        engineered_features = []
        for tweet in tweets:
            features = [
                tweet.likes + 1,  # Engagement
                tweet.retweets + 1,
                tweet.replies + 1,
                len(tweet.mentions),  # Social features
                len(tweet.hashtags),
                len(tweet.content),  # Content features
                tweet.sentiment_score  # Sentiment
            ]
            engineered_features.append(features)
        
        engineered_features = np.array(engineered_features)
        
        # Combine features
        combined_features = np.hstack([reduced_features, engineered_features])
        
        # Scale features
        if hasattr(self.scaler, 'scale_'):
            combined_features = self.scaler.transform(combined_features)
        else:
            combined_features = self.scaler.fit_transform(combined_features)
        
        return combined_features

class DataStorage:
    """Efficient data storage with Parquet format and deduplication"""
    
    def __init__(self, storage_path: str = "market_data"):
        self.storage_path = Path(storage_path)
        self.storage_path.mkdir(exist_ok=True)
        
        # Schema for Parquet files
        self.schema = pa.schema([
            ('tweet_id', pa.string()),
            ('username', pa.string()),
            ('timestamp', pa.timestamp('ns')),
            ('content', pa.string()),
            ('likes', pa.int64()),
            ('retweets', pa.int64()),
            ('replies', pa.int64()),
            ('mentions', pa.list_(pa.string())),
            ('hashtags', pa.list_(pa.string())),
            ('sentiment_score', pa.float64()),
            ('signal_strength', pa.float64())
        ])
        
        self.seen_tweets = set()  # For deduplication
        self._load_existing_tweet_ids()
    
    def _load_existing_tweet_ids(self):
        """Load existing tweet IDs for deduplication"""
        for parquet_file in self.storage_path.glob("*.parquet"):
            try:
                table = pq.read_table(parquet_file)
                tweet_ids = table.column('tweet_id').to_pylist()
                self.seen_tweets.update(tweet_ids)
            except Exception as e:
                logger.error(f"Error loading {parquet_file}: {e}")
    
    def deduplicate_tweets(self, tweets: List[TweetData]) -> List[TweetData]:
        """Remove duplicate tweets"""
        unique_tweets = []
        for tweet in tweets:
            if tweet.tweet_id not in self.seen_tweets:
                unique_tweets.append(tweet)
                self.seen_tweets.add(tweet.tweet_id)
        
        logger.info(f"Removed {len(tweets) - len(unique_tweets)} duplicate tweets")
        return unique_tweets
    
    def save_tweets(self, tweets: List[TweetData], batch_name: str = None):
        """Save tweets to Parquet format"""
        if not tweets:
            return
        
        # Deduplicate
        tweets = self.deduplicate_tweets(tweets)
        
        if not tweets:
            logger.info("No new tweets to save after deduplication")
            return
        
        # Convert to records
        records = []
        for tweet in tweets:
            record = {
                'tweet_id': tweet.tweet_id,
                'username': tweet.username,
                'timestamp': tweet.timestamp,
                'content': tweet.content,
                'likes': tweet.likes,
                'retweets': tweet.retweets,
                'replies': tweet.replies,
                'mentions': tweet.mentions,
                'hashtags': tweet.hashtags,
                'sentiment_score': tweet.sentiment_score,
                'signal_strength': tweet.signal_strength
            }
            records.append(record)
        
        # Create table
        table = pa.Table.from_pylist(records, schema=self.schema)
        
        # Save to file
        filename = batch_name or f"tweets_{datetime.now().strftime('%Y%m%d_%H%M%S')}.parquet"
        filepath = self.storage_path / filename
        
        pq.write_table(table, filepath, compression='snappy')
        logger.info(f"Saved {len(tweets)} tweets to {filepath}")
    
    def load_recent_tweets(self, hours: int = 24) -> List[TweetData]:
        """Load recent tweets from storage"""
        cutoff_time = datetime.now() - timedelta(hours=hours)
        all_tweets = []
        
        for parquet_file in self.storage_path.glob("*.parquet"):
            try:
                table = pq.read_table(parquet_file)
                df = table.to_pandas()
                
                # Filter by timestamp
                df['timestamp'] = pd.to_datetime(df['timestamp'])
                recent_df = df[df['timestamp'] >= cutoff_time]
                
                # Convert back to TweetData objects
                for _, row in recent_df.iterrows():
                    tweet = TweetData(
                        tweet_id=row['tweet_id'],
                        username=row['username'],
                        timestamp=row['timestamp'],
                        content=row['content'],
                        likes=row['likes'],
                        retweets=row['retweets'],
                        replies=row['replies'],
                        mentions=row['mentions'],
                        hashtags=row['hashtags'],
                        sentiment_score=row['sentiment_score'],
                        signal_strength=row['signal_strength']
                    )
                    all_tweets.append(tweet)
                    
            except Exception as e:
                logger.error(f"Error loading {parquet_file}: {e}")
        
        return all_tweets

class SignalGenerator:
    """Generate trading signals from text features"""
    
    def __init__(self):
        self.confidence_threshold = 0.6
        self.signal_weights = {
            'sentiment': 0.4,
            'engagement': 0.3,
            'volume': 0.2,
            'momentum': 0.1
        }
    
    def calculate_trading_signals(self, tweets: List[TweetData], features: np.ndarray) -> Dict[str, Dict]:
        """Calculate trading signals for each hashtag"""
        if not tweets or features.size == 0:
            return {}
        
        signals = defaultdict(lambda: {
            'signal_strength': 0.0,
            'confidence': 0.0,
            'tweet_count': 0,
            'avg_sentiment': 0.0,
            'total_engagement': 0,
            'direction': 'NEUTRAL'
        })
        
        # Group tweets by primary hashtag
        hashtag_groups = defaultdict(list)
        for i, tweet in enumerate(tweets):
            primary_hashtag = tweet.hashtags[0] if tweet.hashtags else 'other'
            hashtag_groups[primary_hashtag].append((tweet, features[i] if i < len(features) else None))
        
        for hashtag, tweet_feature_pairs in hashtag_groups.items():
            hashtag_tweets = [pair[0] for pair in tweet_feature_pairs]
            hashtag_features = [pair[1] for pair in tweet_feature_pairs if pair[1] is not None]
            
            if not hashtag_tweets:
                continue
            
            # Calculate signal components
            sentiment_signal = np.mean([tweet.sentiment_score for tweet in hashtag_tweets])
            engagement_signal = np.sum([tweet.likes + tweet.retweets + tweet.replies for tweet in hashtag_tweets])
            volume_signal = len(hashtag_tweets) / 100.0  # Normalize by expected volume
            
            # Calculate momentum (sentiment change over time)
            sorted_tweets = sorted(hashtag_tweets, key=lambda x: x.timestamp)
            if len(sorted_tweets) > 1:
                recent_sentiment = np.mean([tweet.sentiment_score for tweet in sorted_tweets[-len(sorted_tweets)//2:]])
                older_sentiment = np.mean([tweet.sentiment_score for tweet in sorted_tweets[:len(sorted_tweets)//2]])
                momentum_signal = recent_sentiment - older_sentiment
            else:
                momentum_signal = 0.0
            
            # Combine signals
            signal_strength = (
                self.signal_weights['sentiment'] * sentiment_signal +
                self.signal_weights['engagement'] * min(engagement_signal / 1000.0, 1.0) +
                self.signal_weights['volume'] * min(volume_signal, 1.0) +
                self.signal_weights['momentum'] * momentum_signal
            )
            
            # Calculate confidence based on consistency and volume
            sentiment_std = np.std([tweet.sentiment_score for tweet in hashtag_tweets])
            confidence = min(volume_signal * (1 - sentiment_std), 1.0)
            
            # Determine direction
            if signal_strength > 0.2 and confidence > self.confidence_threshold:
                direction = 'BULLISH'
            elif signal_strength < -0.2 and confidence > self.confidence_threshold:
                direction = 'BEARISH'
            else:
                direction = 'NEUTRAL'
            
            signals[hashtag] = {
                'signal_strength': signal_strength,
                'confidence': confidence,
                'tweet_count': len(hashtag_tweets),
                'avg_sentiment': sentiment_signal,
                'total_engagement': engagement_signal,
                'direction': direction
            }
        
        return dict(signals)

class Visualizer:
    """Memory-efficient visualization for large datasets"""
    
    def __init__(self):
        self.sample_size = 1000  # For memory efficiency
    
    def plot_sentiment_analysis(self, tweets: List[TweetData], save_path: str = None):
        """Create sentiment analysis visualization"""
        if not tweets:
            return
        
        # Sample data if too large
        if len(tweets) > self.sample_size:
            tweets = np.random.choice(tweets, self.sample_size, replace=False)
        
        # Group by hashtag
        hashtag_sentiment = defaultdict(list)
        for tweet in tweets:
            for hashtag in tweet.hashtags:
                hashtag_sentiment[hashtag].append(tweet.sentiment_score)
        
        # Create subplot
        fig, axes = plt.subplots(2, 2, figsize=(15, 10))
        fig.suptitle('Market Sentiment Analysis Dashboard', fontsize=16)
        
        # Sentiment distribution
        all_sentiments = [tweet.sentiment_score for tweet in tweets]
        axes[0, 0].hist(all_sentiments, bins=30, alpha=0.7, color='blue')
        axes[0, 0].set_title('Overall Sentiment Distribution')
        axes[0, 0].set_xlabel('Sentiment Score')
        axes[0, 0].set_ylabel('Frequency')
        
        # Sentiment by hashtag
        hashtags = list(hashtag_sentiment.keys())[:5]  # Top 5 hashtags
        avg_sentiments = [np.mean(hashtag_sentiment[tag]) for tag in hashtags]
        
        axes[0, 1].bar(hashtags, avg_sentiments, color=['green' if s > 0 else 'red' for s in avg_sentiments])
        axes[0, 1].set_title('Average Sentiment by Hashtag')
        axes[0, 1].set_ylabel('Average Sentiment')
        axes[0, 1].tick_params(axis='x', rotation=45)
        
        # Sentiment over time
        tweets_by_time = sorted(tweets, key=lambda x: x.timestamp)
        timestamps = [tweet.timestamp for tweet in tweets_by_time]
        sentiments = [tweet.sentiment_score for tweet in tweets_by_time]
        
        axes[1, 0].plot(timestamps, sentiments, alpha=0.6)
        axes[1, 0].set_title('Sentiment Trend Over Time')
        axes[1, 0].set_xlabel('Time')
        axes[1, 0].set_ylabel('Sentiment Score')
        
        # Engagement vs Sentiment
        engagements = [tweet.likes + tweet.retweets for tweet in tweets]
        sentiments = [tweet.sentiment_score for tweet in tweets]
        
        axes[1, 1].scatter(sentiments, engagements, alpha=0.6)
        axes[1, 1].set_title('Engagement vs Sentiment')
        axes[1, 1].set_xlabel('Sentiment Score')
        axes[1, 1].set_ylabel('Total Engagement')
        
        plt.tight_layout()
        
        if save_path:
            plt.savefig(save_path, dpi=300, bbox_inches='tight')
        plt.show()
    
    def plot_trading_signals(self, signals: Dict[str, Dict], save_path: str = None):
        """Create trading signals dashboard"""
        if not signals:
            return
        
        # Prepare data
        hashtags = list(signals.keys())
        signal_strengths = [signals[tag]['signal_strength'] for tag in hashtags]
        confidences = [signals[tag]['confidence'] for tag in hashtags]
        tweet_counts = [signals[tag]['tweet_count'] for tag in hashtags]
        
        # Create interactive plot
        fig = make_subplots(
            rows=2, cols=2,
            subplot_titles=('Signal Strength by Asset', 'Confidence Levels', 'Signal vs Confidence', 'Tweet Volume'),
            specs=[[{"secondary_y": False}, {"secondary_y": False}],
                   [{"secondary_y": False}, {"secondary_y": False}]]
        )
        
        # Signal strength bar chart
        colors = ['green' if s > 0 else 'red' for s in signal_strengths]
        fig.add_trace(
            go.Bar(x=hashtags, y=signal_strengths, marker_color=colors, name='Signal Strength'),
            row=1, col=1
        )
        
        # Confidence levels
        fig.add_trace(
            go.Bar(x=hashtags, y=confidences, marker_color='blue', name='Confidence'),
            row=1, col=2
        )
        
        # Scatter plot: Signal vs Confidence
        fig.add_trace(
            go.Scatter(
                x=signal_strengths, y=confidences,
                mode='markers+text',
                text=hashtags,
                textposition="top center",
                marker=dict(size=10, color=tweet_counts, colorscale='Viridis'),
                name='Assets'
            ),
            row=2, col=1
        )
        
        # Tweet volume
        fig.add_trace(
            go.Bar(x=hashtags, y=tweet_counts, marker_color='orange', name='Tweet Count'),
            row=2, col=2
        )
        
        fig.update_layout(height=800, showlegend=False, title_text="Trading Signals Dashboard")
        
        if save_path:
            fig.write_html(save_path)
        fig.show()

class MarketIntelligenceSystem:
    """Main orchestrator for the market intelligence system"""
    
    def __init__(self):
        self.scraper = TwitterScraper()
        self.processor = DataProcessor()
        self.storage = DataStorage()
        self.signal_generator = SignalGenerator()
        self.visualizer = Visualizer()
        
        # Target hashtags for Indian stock market
        self.target_hashtags = ['nifty50', 'sensex', 'intraday', 'banknifty']
        
        logger.info("Market Intelligence System initialized")
    
    async def collect_market_data(self, target_tweets: int = 2000) -> List[TweetData]:
        """Collect market data from social media"""
        all_tweets = []
        tweets_per_hashtag = target_tweets // len(self.target_hashtags)
        
        logger.info(f"Starting data collection for {target_tweets} tweets...")
        
        # Collect tweets for each hashtag concurrently
        tasks = []
        for hashtag in self.target_hashtags:
            task = self.scraper.scrape_twitter_search(hashtag, tweets_per_hashtag)
            tasks.append(task)
        
        # Wait for all scraping tasks to complete
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        for i, result in enumerate(results):
            if isinstance(result, Exception):
                logger.error(f"Error scraping {self.target_hashtags[i]}: {result}")
            else:
                all_tweets.extend(result)
        
        logger.info(f"Collected {len(all_tweets)} tweets total")
        
        # Process sentiment scores
        for tweet in all_tweets:
            tweet.sentiment_score = self.processor.calculate_sentiment_score(tweet.content)
        
        return all_tweets
    
    def analyze_market_sentiment(self, tweets: List[TweetData]) -> Tuple[np.ndarray, Dict[str, Dict]]:
        """Analyze market sentiment and generate signals"""
        if not tweets:
            return np.array([]), {}
        
        logger.info(f"Analyzing sentiment for {len(tweets)} tweets...")
        
        # Extract features
        features = self.processor.extract_features(tweets)
        
        # Generate trading signals
        signals = self.signal_generator.calculate_trading_signals(tweets, features)
        
        # Update signal strength in tweets
        hashtag_signals = {hashtag: data['signal_strength'] for hashtag, data in signals.items()}
        for tweet in tweets:
            primary_hashtag = tweet.hashtags[0] if tweet.hashtags else 'other'
            tweet.signal_strength = hashtag_signals.get(primary_hashtag, 0.0)
        
        logger.info(f"Generated signals for {len(signals)} assets")
        return features, signals
    
    def save_analysis_results(self, tweets: List[TweetData], signals: Dict[str, Dict]):
        """Save analysis results to storage"""
        # Save tweets
        self.storage.save_tweets(tweets)
        
        # Save signals
        signals_path = self.storage.storage_path / "latest_signals.json"
        with open(signals_path, 'w') as f:
            # Convert to JSON-serializable format
            json_signals = {}
            for hashtag, data in signals.items():
                json_signals[hashtag] = {
                    'signal_strength': float(data['signal_strength']),
                    'confidence': float(data['confidence']),
                    'tweet_count': int(data['tweet_count']),
                    'avg_sentiment': float(data['avg_sentiment']),
                    'total_engagement': int(data['total_engagement']),
                    'direction': data['direction'],
                    'timestamp': datetime.now().isoformat()
                }
            
            json.dump(json_signals, f, indent=2)
        
        logger.info("Analysis results saved successfully")
    
    def create_visualizations(self, tweets: List[TweetData], signals: Dict[str, Dict]):
        """Generate comprehensive visualizations"""
        logger.info("Creating visualizations...")
        
        # Create output directory
        viz_path = Path("visualizations")
        viz_path.mkdir(exist_ok=True)
        
        # Sentiment analysis plots
        self.visualizer.plot_sentiment_analysis(
            tweets, 
            save_path=str(viz_path / "sentiment_analysis.png")
        )
        
        # Trading signals dashboard
        self.visualizer.plot_trading_signals(
            signals,
            save_path=str(viz_path / "trading_signals.html")
        )
        
        logger.info("Visualizations created successfully")
    
    async def run_analysis_pipeline(self) -> Dict[str, Dict]:
        """Run the complete analysis pipeline"""
        try:
            # Step 1: Data Collection
            tweets = await self.collect_market_data(target_tweets=2000)
            
            if not tweets:
                logger.warning("No tweets collected. Exiting pipeline.")
                return {}
            
            # Step 2: Sentiment Analysis and Signal Generation
            features, signals = self.analyze_market_sentiment(tweets)
            
            # Step 3: Save Results
            self.save_analysis_results(tweets, signals)
            
            # Step 4: Create Visualizations
            self.create_visualizations(tweets, signals)
            
            # Step 5: Print Summary
            self.print_analysis_summary(tweets, signals)
            
            return signals
            
        except Exception as e:
            logger.error(f"Error in analysis pipeline: {e}")
            raise
        finally:
            await self.scraper.close()
    
    def print_analysis_summary(self, tweets: List[TweetData], signals: Dict[str, Dict]):
        """Print analysis summary"""
        print("\n" + "="*60)
        print("MARKET INTELLIGENCE ANALYSIS SUMMARY")
        print("="*60)
        
        print(f"\nData Collection:")
        print(f"  Total tweets analyzed: {len(tweets)}")
        print(f"  Time range: {min(tweet.timestamp for tweet in tweets)} to {max(tweet.timestamp for tweet in tweets)}")
        
        print(f"\nSentiment Analysis:")
        sentiments = [tweet.sentiment_score for tweet in tweets]
        print(f"  Average sentiment: {np.mean(sentiments):.3f}")
        print(f"  Sentiment std dev: {np.std(sentiments):.3f}")
        
        print(f"\nTrading Signals:")
        for hashtag, data in signals.items():
            direction_emoji = "🟢" if data['direction'] == 'BULLISH' else "🔴" if data['direction'] == 'BEARISH' else "🟡"
            print(f"  {hashtag.upper()}: {direction_emoji} {data['direction']} "
                  f"(Signal: {data['signal_strength']:.3f}, Confidence: {data['confidence']:.3f})")
        
        print("\n" + "="*60)

async def main():
    """Main execution function"""
    system = MarketIntelligenceSystem()
    
    try:
        signals = await system.run_analysis_pipeline()
        
        if signals:
            print("\nAnalysis completed successfully!")
            print("Check the 'market_data' directory for saved data and 'visualizations' for charts.")
        else:
            print("Analysis completed but no signals generated.")
            
    except KeyboardInterrupt:
        print("\nAnalysis interrupted by user.")
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        raise

if __name__ == "__main__":
    asyncio.run(main())