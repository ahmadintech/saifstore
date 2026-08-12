import { Mail, Trash2, CheckCircle, Circle } from "lucide-react";
import { router } from "@inertiajs/react";
import toast from "react-hot-toast";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function ContactMessagesPage({ messages }: { messages: { data: ContactMessage[] } }) {
  const list = messages?.data || [];

  const markRead = (msg: ContactMessage) => {
    router.patch(`/dashboard/contact-messages/${msg.id}/read`, {}, {
      preserveScroll: true,
    });
  };

  const remove = (msg: ContactMessage) => {
    router.delete(`/dashboard/contact-messages/${msg.id}`, {
      preserveScroll: true,
      onSuccess: () => toast.success("Message deleted."),
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Contact Messages</h1>
          <p className="text-gray-500 mt-1">Messages submitted through the public Contact page.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          {list.length === 0 ? (
            <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-3">
              <Mail className="w-8 h-8 text-gray-300" />
              No messages yet.
            </div>
          ) : (
            list.map((msg) => (
              <div key={msg.id} className={`p-6 transition-colors ${msg.is_read ? "" : "bg-primary/5"}`}>
                <div className="flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-start mb-2">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-gray-900">{msg.name}</h3>
                      <span className="text-xs text-gray-500">{msg.email}</span>
                      {!msg.is_read && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-primary/10 text-primary">New</span>
                      )}
                    </div>
                    {msg.subject && <p className="text-sm font-medium text-gray-700 mt-1">{msg.subject}</p>}
                    <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => markRead(msg)}
                      disabled={msg.is_read}
                      title={msg.is_read ? "Read" : "Mark as read"}
                      className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 disabled:opacity-40 disabled:cursor-default transition-colors"
                    >
                      {msg.is_read ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Circle className="w-4 h-4" />}
                    </button>
                    <button onClick={() => remove(msg)} title="Delete" className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 whitespace-pre-line">{msg.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
