// src/components/features/tweet/TweetBox.tsx
import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Button } from '../../../common/Button/Button';
import { MAX_TWEET_LENGTH } from '../../../../utils/constants';

const TweetBoxContainer = styled('div')`
  padding: 16px;
  border-bottom: 1px solid #e6ecf0;
`;

const TweetInput = styled('textarea')`
  width: 100%;
  border: none;
  font-size: 16px;
  font-family: inherit;
  resize: none;
  min-height: 100px;
  
  &:focus {
    outline: none;
  }
`;

export const TweetBox: React.FC = () => {
    const [tweet, setTweet] = useState('');

    return (
        <TweetBoxContainer>
            <TweetInput
                placeholder="What's happening?"
                value={tweet}
                onChange={(e) => setTweet(e.target.value)}
                maxLength={MAX_TWEET_LENGTH}
            />
            <Button
                variant="contained"
                color="primary"
                disabled={!tweet.trim() || tweet.length > MAX_TWEET_LENGTH}
            >
                Tweet
            </Button>
        </TweetBoxContainer>
    );
};
