// conversationData.ts
export type Message = {
  id: number;
  text: string;
};

export const CONVERSATION: Message[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  text: `Message ${i + 1}`,
}));
