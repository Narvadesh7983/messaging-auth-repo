import {FormEvent,useCallback,useEffect,useRef,useState,} from "react";
import { Link, useParams } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import LogoutButton from "../features/auth/components/LogoutButton";

import {getConversations,getMessages,markMessagesAsRead,sendMessage,} from "../features/messaging/services/messagingService";

import { Message, Conversation,} from "../features/messaging/types/messaging.types";

const formatTime = (date?: string | null) => {
  if (!date) return "";

  return new Date(date).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ConversationDetailsPage = () => {
  const { conversationId } = useParams<{
    conversationId: string;
  }>();

  const { user } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [otherName, setOtherName] = useState("Conversation");
  const [messageText, setMessageText] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const loadMessages = useCallback(async () => {
    if (!conversationId) return;

    try {
      const [messageData, conversationData] = await Promise.all([
        getMessages(conversationId),
        getConversations(),
      ]);

      setMessages(messageData);

      const currentConversation = conversationData.find(
        (conversation: Conversation) =>
          conversation._id === conversationId
      );

      const otherUser = currentConversation?.participants.find(
        (participant) => participant._id !== user?._id
      );

      setOtherName(
        otherUser?.name || "Conversation"
      );

      await markMessagesAsRead(conversationId);
      const updatedMessages = await getMessages(conversationId);

      setMessages(updatedMessages);
      setError("");
    } catch (error) {
      console.error("Loading messages failed:", error);

      const apiError = error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setError(
        apiError.response?.data?.message ||
        "Unable to load messages. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [conversationId, user?._id]);
  useEffect(() => {
    if (!conversationId) return;

    loadMessages();

    const intervalId = window.setInterval(() => {
      loadMessages();
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [conversationId, loadMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);
  const handleSend = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const content = messageText.trim();

    if (!conversationId || !content || sending) {
      return;
    }

    try {
      setSending(true);
      setError("");

      await sendMessage(conversationId, content);

      setMessageText("");

      await loadMessages();
    } catch (error) {
      console.error("Sending message failed:", error);

      const apiError = error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setError(
        apiError.response?.data?.message ||
        "Message could not be sent. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="app-page">
      <header className="topbar">
        <Link className="brand" to="/dashboard">
          Message<span>Hub</span>
        </Link>

        <nav>
          <Link
            to="/conversations"
            className="nav-link active"
          >
            Conversations
          </Link>

          <Link to="/profile" className="nav-link">
            Profile
          </Link>
        </nav>

        <div className="topbar-user">
          <span>{user?.name}</span>
          <LogoutButton />
        </div>
      </header>

      <main className="content-wrap chat-wrap">
        <Link
          to="/conversations"
          className="back-link"
        >
          ← Back to conversations
        </Link>

        <section className="chat-panel">
          <div className="chat-header">
            <div className="avatar">
              {otherName.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1>{otherName}</h1>
              <p className="muted">
                One-to-one conversation
              </p>
            </div>
          </div>

          <div className="messages-area">
            {loading && messages.length === 0 && (
              <div className="empty-state">
                Loading messages...
              </div>
            )}

            {!loading && messages.length === 0 && (
              <div className="empty-state">
                <h2>Say hello!</h2>
                <p>Your messages will appear here.</p>
              </div>
            )}

            {messages.map((message: Message) => {
              const isMine =
                message.sender?._id === user?._id;

              let status = "✓ Sent";

              if (message.receivedAt) {
                status = "✓ Delivered";
              }

              if (message.readAt) {
                status = "✓✓ Read";
              }

              return (
                <div
                  key={message._id}
                  className={`message-row ${
                    isMine ? "message-row-mine" : ""
                  }`}
                >
                  <div
                    className={`message-bubble ${
                      isMine
                        ? "message-mine"
                        : "message-theirs"
                    }`}
                  >
                    <p>{message.content}</p>

                    <div className="message-meta">
                      <time>
                        {formatTime(
                          message.sentAt || message.createdAt
                        )}
                      </time>

                      {isMine && (
                        <span>
                          {status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div className="inline-error">
              {error}
            </div>
          )}

          <form
            className="message-composer"
            onSubmit={handleSend}
          >
            <input
              type="text"
              value={messageText}
              onChange={(event) =>
                setMessageText(event.target.value)
              }
              placeholder="Write a message..."
              maxLength={5000}
              aria-label="Message"
            />

            <button
              className="button button-primary"
              type="submit"
              disabled={!messageText.trim() || sending}
            >
              {sending ? "Sending..." : "Send"}
            </button>
          </form>

          <p className="chat-footnote">
            Messages refresh automatically every 5 seconds.
          </p>
        </section>
      </main>
    </div>
  );
};

export default ConversationDetailsPage;