'use client'

import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/supabase/client'
import type { VenueMessage } from '@/lib/types'

interface SenderRef { full_name: string | null; role: 'customer' | 'owner' | 'admin' }

export interface VenueMessageRow extends VenueMessage {
  sender: SenderRef | SenderRef[] | null
}

function senderOf(sender: VenueMessageRow['sender']) {
  return Array.isArray(sender) ? sender[0] : sender
}

export function VenueConversation({
  venueId,
  currentUserId,
  initialMessages,
}: {
  venueId: string
  currentUserId: string
  initialMessages: VenueMessageRow[]
}) {
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  useEffect(() => {
    const channel = supabase
      .channel(`venue_messages:${venueId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'venue_messages', filter: `venue_id=eq.${venueId}` },
        async (payload) => {
          const row = payload.new as VenueMessage
          const { data: sender } = await supabase
            .from('profiles')
            .select('full_name, role')
            .eq('id', row.sender_id)
            .single()
          setMessages((prev) => (prev.some((m) => m.id === row.id) ? prev : [...prev, { ...row, sender }]))
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [venueId])

  useEffect(() => {
    const unreadFromOthers = messages.filter((m) => m.sender_id !== currentUserId && !m.read_at).map((m) => m.id)
    if (unreadFromOthers.length === 0) return
    void supabase.from('venue_messages').update({ read_at: new Date().toISOString() }).in('id', unreadFromOthers)
  }, [messages, currentUserId, supabase])

  async function handleSend() {
    const text = draft.trim()
    if (!text) return
    setSending(true)
    const { data, error } = await supabase
      .from('venue_messages')
      .insert({ venue_id: venueId, sender_id: currentUserId, message: text })
      .select('id, sender_id, message, read_at, created_at, sender:profiles!sender_id(full_name, role)')
      .single()
    setSending(false)
    if (!error && data) {
      setMessages((prev) => (prev.some((m) => m.id === data.id) ? prev : [...prev, data as unknown as VenueMessageRow]))
      setDraft('')
    }
  }

  const lastMessage = messages[messages.length - 1]
  const lastSenderRole = lastMessage ? senderOf(lastMessage.sender)?.role : null
  const waitingLabel =
    messages.length === 0
      ? null
      : lastSenderRole === 'owner'
        ? 'Admin reply required'
        : 'Waiting for owner response'

  return (
    <div className="flex flex-col h-[420px]">
      {waitingLabel && (
        <div className="mb-3">
          <span
            className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full ${
              waitingLabel === 'Admin reply required' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {waitingLabel}
          </span>
        </div>
      )}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-8">No messages yet. Start the conversation.</p>
        )}
        {messages.map((m) => {
          const isMine = m.sender_id === currentUserId
          const sender = senderOf(m.sender)
          return (
            <div key={m.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                  isMine ? 'bg-[#452dfa] text-white rounded-br-sm' : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                }`}
              >
                {m.message}
              </div>
              <span className="text-[11px] text-gray-400 mt-1 px-1">
                {sender?.full_name ?? (sender?.role === 'admin' ? 'Admin' : 'Owner')} ·{' '}
                {new Date(m.created_at).toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>
      <div className="mt-3 flex items-end gap-2">
        <Textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void handleSend()
            }
          }}
          placeholder="Write a message..."
          className="min-h-10 max-h-32 resize-none"
        />
        <Button size="icon" onClick={() => void handleSend()} disabled={sending || !draft.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
