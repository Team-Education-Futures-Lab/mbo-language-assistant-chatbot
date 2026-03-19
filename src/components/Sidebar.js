import React, { useState } from 'react';
import { Plus, MessageSquare, Settings, HelpCircle, Trash2, Edit3, MoreHorizontal, User, PanelLeftOpen, PanelLeftClose, Mic, Radio } from 'lucide-react';

export default function Sidebar({
  conversations,
  activeId,
  currentPage,
  onSwitchPage,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
  isOpen,
  onToggle
}) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const handleRename = (id) => {
    const conversation = conversations.find(c => c.id === id);
    if (conversation) {
      setEditingId(id);
      setEditTitle(conversation.title);
    }
  };

  const saveRename = (id) => {
    if (editTitle.trim()) {
      onRenameChat(id, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      saveRename(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  if (!isOpen) {
    return (
      <aside className="w-15 overflow-visible bg-app-sidebar border-r border-app-border flex flex-col transition-all duration-300 fixed left-0 top-0 bottom-0 z-50 flex-shrink-0">
        <div style={{display: 'flex', justifyContent: 'center', paddingTop: 12}}>
          <button className="w-10 h-10 rounded border-none bg-transparent flex items-center justify-center cursor-pointer text-app-text-secondary hover:bg-gray-200 ripple" onClick={onToggle} title="Zijbalk openen">
            <PanelLeftOpen size={20} />
          </button>
        </div>
      </aside>
    );
  }

  // navigation buttons for pages
  const renderNav = () => (
    <div className="flex flex-col p-3 gap-1">
      <button
        className={`flex items-center gap-3 px-3 py-2.5 border-none bg-transparent cursor-pointer text-app-text-primary text-sm rounded hover:bg-gray-200 transition-colors duration-200 w-full ripple ${currentPage === 'chat' ? 'bg-gray-400' : ''}`}
        onClick={() => onSwitchPage('chat')}
      >
        <MessageSquare size={16} />
        <span>Chat</span>
      </button>
      <button
        className={`flex items-center gap-3 px-3 py-2.5 border-none bg-transparent cursor-pointer text-app-text-primary text-sm rounded hover:bg-gray-200 transition-colors duration-200 w-full ripple ${currentPage === 'speech' ? 'bg-gray-400' : ''}`}
        onClick={() => onSwitchPage('speech')}
      >
        <Mic size={16} />
        <span>Spraak</span>
      </button>
      <button
        className={`flex items-center gap-3 px-3 py-2.5 border-none bg-transparent cursor-pointer text-app-text-primary text-sm rounded hover:bg-gray-200 transition-colors duration-200 w-full ripple ${currentPage === 'live-stt' ? 'bg-gray-400' : ''}`}
        onClick={() => onSwitchPage('live-stt')}
      >
        <Radio size={16} />
        <span>Live STT</span>
      </button>
    </div>
  );

  return (
    <aside className="w-sidebar-width bg-app-sidebar border-r border-app-border flex flex-col transition-all duration-300 fixed left-0 top-0 bottom-0 z-50 flex-shrink-0">
      <div className="p-3 border-b border-app-border flex items-center gap-2">
        <button 
          className="flex-1 flex items-center gap-3 px-3 py-3 border border-app-border rounded hover:bg-gray-100 bg-transparent text-app-text-primary text-sm font-medium cursor-pointer transition-colors duration-200 ripple hover-lift"
          onClick={onNewChat}
        >
          <Plus size={16} />
          <span>Nieuwe chat</span>
        </button>
        <div style={{marginLeft: 'auto'}}>
          <button className="p-2 border-none bg-transparent cursor-pointer text-app-text-secondary rounded hover:bg-gray-200 transition-colors duration-200 ripple" onClick={onToggle} title="Zijbalk sluiten">
            <PanelLeftClose size={18} />
          </button>
        </div>
      </div>

      {renderNav()}

      <div className="flex-1 overflow-y-auto p-2">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className={`group flex items-center gap-3 px-3 py-2.5 mb-0.5 rounded cursor-pointer transition-colors duration-200 relative overflow-hidden hover:bg-gray-200 ${conv.id === activeId ? 'bg-gray-300' : ''}`}
            onClick={() => onSelectChat(conv.id)}
          >
            <MessageSquare size={16} className="flex-shrink-0 text-app-text-secondary" />
            {editingId === conv.id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={() => saveRename(conv.id)}
                onKeyDown={(e) => handleKeyDown(e, conv.id)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
                className="flex-1 px-2 py-1 border border-app-accent rounded text-sm bg-white focus-ring"
              />
            ) : (
              <span className="flex-1 text-sm text-app-text-primary whitespace-nowrap overflow-hidden text-ellipsis">{conv.title}</span>
            )}
            
            {conv.id === activeId && editingId !== conv.id && (
              <div className="flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <button 
                  className="p-1 border-none bg-transparent cursor-pointer text-app-text-secondary rounded hover:bg-gray-300 hover:text-app-text-primary flex items-center justify-center transition-colors duration-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRename(conv.id);
                  }}
                  title="Hernoemen"
                >
                  <Edit3 size={14} />
                </button>
                <button 
                  className="p-1 border-none bg-transparent cursor-pointer text-app-text-secondary rounded hover:bg-gray-300 hover:text-app-text-primary flex items-center justify-center transition-colors duration-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteChat(conv.id);
                  }}
                  title="Verwijderen"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-app-border flex flex-col gap-1">
        <button className="flex items-center gap-3 px-3 py-2.5 border-none bg-transparent cursor-pointer text-app-text-primary text-sm rounded hover:bg-gray-200 transition-colors duration-200 ripple">
          <Settings size={16} />
          <span>Instellingen</span>
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 border-none bg-transparent cursor-pointer text-app-text-primary text-sm rounded hover:bg-gray-200 transition-colors duration-200 ripple">
          <HelpCircle size={16} />
          <span>Hulp & FAQ</span>
        </button>
        <div className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded cursor-pointer hover:bg-gray-200 transition-colors duration-200">
          <div className="w-7 h-7 rounded-full bg-app-accent text-white flex items-center justify-center">
            <User size={16} />
          </div>
          <span className="flex-1 text-sm font-medium">Gebruiker</span>
          <MoreHorizontal size={16} />
        </div>
      </div>
    </aside>
  );
}
