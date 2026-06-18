import { TonClient } from '@ton/ton';
import { Address } from '@ton/core';
import type { Wallet, Token, JettonData } from '../types/index.js';

export class TonService {
  private client: TonClient;
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.client = new TonClient({
      endpoint: 'https://toncenter.com/api/v2/jsonRPC',
      apiKey: apiKey
    });
  }

  async getWalletBalance(address: string): Promise<string> {
    try {
      const addr = Address.parse(address);
      const balance = await this.client.getBalance(addr);
      return balance.toString();
    } catch (error) {
      throw new Error(`Failed to get wallet balance: ${error}`);
    }
  }

  async getWalletState(address: string): Promise<any> {
    try {
      const addr = Address.parse(address);
      const state = await this.client.getContractState(addr);
      return state;
    } catch (error) {
      throw new Error(`Failed to get wallet state: ${error}`);
    }
  }

  async getTransaction(address: string, limit: number = 10): Promise<any[]> {
    try {
      const response = await fetch(
        `https://toncenter.com/api/v2/getTransactions?account=${address}&limit=${limit}&api_key=${this.apiKey}`
      );
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      throw new Error(`Failed to get transactions: ${error}`);
    }
  }

  async estimateGas(message: any): Promise<string> {
    try {
            // @ts-ignore
      const estimate = await this.client.estimateExternalMessage(Address.parse(message.address), { body: message.payload });
      // @ts-ignore
      return estimate.source_fees.in_fwd_fee.toString();
    } catch (error) {
      throw new Error(`Failed to estimate gas: ${error}`);
    }
  }
}
