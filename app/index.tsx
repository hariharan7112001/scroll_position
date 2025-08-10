// import React, { useEffect, useState } from "react";
// import { FlatList, Text, View } from "react-native";
// import ChatData from "../chat.json";
// import "../global.css";

// interface Chat {
//   id: number;
//   message: string;
//   person: string;
// }

// const Index = () => {
//   const [message, setAllMessage] = useState<Chat[]>([]);

//   useEffect(() => {
//     setAllMessage(ChatData.slice(0,20));
//   }, []);

//   const renderChat = ({ item }: { item: Chat }) => {
//     const isSender = item.person === "sender";

//     return (
//       <View
//         className={`flex-row my-1 ${isSender ? "justify-end" : "justify-start"}`}
//       >
//         <View
//           className={`px-3 py-4 rounded-lg max-w-[70%] ${
//             isSender ? "bg-blue-500" : "bg-gray-300"
//           }`}
//         >
//           <Text className={`${isSender ? "text-white" : "text-black"}`}>
//             {item.message}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View className="flex-1 bg-white p-3">
//       <FlatList
//         data={message}
//         renderItem={renderChat}
//         keyExtractor={(item) => item.id.toString()}
//         inverted
//       />
//     </View>
//   );
// };

// export default Index;

// import React, { useEffect, useRef, useState } from "react";
// import { FlatList, Text, View } from "react-native";
// import ChatData from "../chat.json";
// import "../global.css";

// interface Chat {
//   id: number;
//   message: string;
//   person: string;
// }

// const MESSAGES_PER_PAGE = 20;

// const Index = () => {
//   const [messages, setMessages] = useState<Chat[]>([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const listRef = useRef<FlatList>(null);

//   // Load initial messages
//   useEffect(() => {
//     const startIndex = ChatData.length - MESSAGES_PER_PAGE;
//     setMessages(ChatData.slice(startIndex));
//   }, []);

//   // Load older messages when user scrolls to top
//   const loadOlderMessages = () => {
//     if (loading) return;

//     const totalMessages = ChatData.length;
//     const currentCount = page * MESSAGES_PER_PAGE;
//     if (currentCount >= totalMessages) return; // No more messages

//     setLoading(true);

//     setTimeout(() => {
//       const newPage = page + 1;
//       const startIndex = Math.max(totalMessages - newPage * MESSAGES_PER_PAGE, 0);
//       const endIndex = totalMessages - (page * MESSAGES_PER_PAGE);

//       const olderMessages = ChatData.slice(startIndex, endIndex);

//       setMessages(prev => [...olderMessages, ...prev]);
//       setPage(newPage);
//       setLoading(false);
//     }, 300); // small delay for smoothness
//   };

//   const renderChat = ({ item }: { item: Chat }) => {
//     const isSender = item.person === "sender";

//     return (
//       <View
//         className={`flex-row my-1 ${isSender ? "justify-end" : "justify-start"}`}
//       >
//         <View
//           className={`px-3 py-4 rounded-lg max-w-[70%] ${
//             isSender ? "bg-blue-500" : "bg-gray-300"
//           }`}
//         >
//           <Text className={`${isSender ? "text-white" : "text-black"}`}>
//             {item.message}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View className="flex-1 bg-white p-3">
//       <FlatList
//         ref={listRef}
//         data={messages}
//         renderItem={renderChat}
//         keyExtractor={(item) => item.id.toString()}
//         onEndReached={loadOlderMessages} // Trigger when near top (because inverted)
//         onEndReachedThreshold={0.1} // 10% from top
//         ListFooterComponent={
//           loading ? <Text className="text-center text-gray-400">Loading...</Text> : null
//         }
//       />
//     </View>
//   );
// };

// export default Index;

import React, { useEffect, useRef, useState } from "react";
import { FlatList, Text, View } from "react-native";
import ChatData from "../chat.json";
import "../global.css";

interface Chat {
  id: number;
  message: string;
  person: string;
}

const MESSAGES_PER_PAGE = 20;

const Index = () => {
  const [messages, setMessages] = useState<Chat[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);
  const scrollOffsetRef = useRef<number>(0);

  // Load initial messages
  useEffect(() => {
    const startIndex = ChatData.length - MESSAGES_PER_PAGE;
    setMessages(ChatData.slice(startIndex));
  }, []);

  // Handle scroll to capture offset
  const onScroll = (event: any) => {
    scrollOffsetRef.current = event.nativeEvent.contentOffset.y;
  };

  // Load older messages when user scrolls to top
  const loadOlderMessages = () => {
    if (loading) return;

    const totalMessages = ChatData.length;
    const currentCount = page * MESSAGES_PER_PAGE;
    if (currentCount >= totalMessages) return; // No more messages

    setLoading(true);

    // Get the current scroll offset before loading new messages
    const previousOffset = scrollOffsetRef.current;

    setTimeout(() => {
      const newPage = page + 1;
      const startIndex = Math.max(totalMessages - newPage * MESSAGES_PER_PAGE, 0);
      const endIndex = totalMessages - (page * MESSAGES_PER_PAGE);

      const olderMessages = ChatData.slice(startIndex, endIndex);

      // Update messages
      setMessages((prev) => [...olderMessages, ...prev]);
      setPage(newPage);

      // Restore scroll position after new messages are added
      if (listRef.current) {
        listRef.current.scrollToOffset({
          offset: previousOffset + (olderMessages.length * 60), // Adjust offset (60 is an estimated item height)
          animated: false,
        });
      }

      setLoading(false);
    }, 300); // Small delay for smoothness
  };

  const renderChat = ({ item }: { item: Chat }) => {
    const isSender = item.person === "sender";

    return (
      <View
        className={`flex-row my-1 ${isSender ? "justify-end" : "justify-start"}`}
      >
        <View
          className={`px-3 py-4 rounded-lg max-w-[70%] ${
            isSender ? "bg-blue-500" : "bg-gray-300"
          }`}
        >
          <Text className={`${isSender ? "text-white" : "text-black"}`}>
            {item.message}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-white p-3">
      <FlatList
        ref={listRef}
        inverted
        data={messages}
        renderItem={renderChat}
        keyExtractor={(item) => item.id.toString()}
        onScroll={onScroll} // Capture scroll offset
        scrollEventThrottle={16} // Ensure smooth scroll tracking
        onEndReached={loadOlderMessages} // Trigger when near top (because inverted)
        onEndReachedThreshold={0.1} // 10% from top
        ListFooterComponent={
          loading ? <Text className="text-center text-gray-400">Loading...</Text> : null
        }
      />
    </View>
  );
};

export default Index;