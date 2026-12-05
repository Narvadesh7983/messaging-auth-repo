import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import useAuth from "../features/auth/hooks/useAuth";
import LogoutButton from "../features/auth/components/LogoutButton";

import { getConversations } from "../features/messaging/services/messagingService";

import { Conversation } from "../features/messaging/types/messaging.types";

const ConversationsPage = () => {
  const { user } = useAuth();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadConversations = useCallback(async () => {
    try {
      setError("");

      const data = await getConversations();

      setConversations(data);
    } catch (error) {
      console.error("Conversation loading error:", error);

      setError(
        "Unable to load conversations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  return (
    <div className="app-page">
      <header className="topbar">
        <h1 className="brand">
          Message<span>Hub</span>
        </h1>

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

      <main className="content-wrap">
        <div className="page-heading">
          <div>
            <p className="eyebrow">YOUR INBOX</p>
            <h1>Conversations</h1>
            <p className="muted">
              Your one-to-one conversations.
            </p>
          </div>

          <button className="button button-secondary" type="button"
            onClick={loadConversations}>
            Refresh
          </button>
        </div>

        {loading && (
          <div className="panel empty-state">
            Loading conversations...
          </div>
        )}

        {!loading && error && (
          <div className="panel error-panel">
            <p>{error}</p>

            <button className="button button-primary" type="button" onClick={loadConversations}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && conversations.length === 0 && (
          <div className="panel empty-state">
            <h2>No conversations found</h2>

            <p>
              Make sure the two demo users and their conversation
              have been seeded in MongoDB.
            </p>
          </div>
        )}

        {!loading && !error && conversations.length > 0 && (
          <section className="conversation-list">
            {conversations.map((conversation) => {
              const otherUser = conversation.participants.find(
                (participant) => participant._id !== user?._id
              );

              return (
                <Link
                  key={conversation._id}
                  to={`/conversations/${conversation._id}`}
                  className="conversation-card"
                >
                  <div className="avatar">
                    {otherUser?.name ?.charAt(0).toUpperCase()}
                  </div>

                  <div className="conversation-summary">
                    <div className="conversation-title-row">
                      <h2>
                        {otherUser?.name || "Unknown user"}
                      </h2>
                    </div>

                    <p>
                      {otherUser?.email}
                    </p>
                  </div>

                  <span className="conversation-arrow">
                    →
                  </span>
                </Link>
              );
            })}
          </section> )}</main></div>
  );
};

export default ConversationsPage;