import fs from 'fs/promises';
import { encoding_for_model } from 'tiktoken';

const getDataFile = async (filePath) => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return data;
    } catch (err) {
        console.error('Error reading file:', err);
        throw err;
    }
};

const codificationData = (text, model = 'gpt-3.5-turbo') => {
    const encoding = encoding_for_model(model);
    const tokenized = encoding.encode(text);

    return {
        tokenized,
        tokenCount: tokenized.length
    }
}

const getCostPer1KTokens = (model, tokenCount) => {
    const costPer1K = {
        'gpt-3.5-turbo': 0.002,
        'gpt-4': 0.03,
        'gpt-4-32k': 0.06
    };

    const cost = (tokenCount * (costPer1K[model] || 0)) / 1000;
    return cost;
}

const content = await getDataFile('files/libro.txt');
console.log(content);

const codified = codificationData(content, 'gpt-4');
console.log('Tokenized Data:', codified.tokenized);
console.log('Total Tokens:', codified.tokenCount);

const cost = getCostPer1KTokens('gpt-4', codified.tokenCount);
console.log('Estimated Cost for gpt-4:', `$${cost.toFixed(4)}`);
