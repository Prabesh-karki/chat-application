import React from 'react'

function MessageArea() {
  return (
    <div className="flex-1 h-full bg-white flex flex-col justify-between">
      {/* Chat header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Chat</h2>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {/* Example messages */}
        <div className="flex justify-start">
          <div className="bg-blue-100 text-blue-900 px-4 py-2 rounded-lg max-w-xs">
            Hello! How are you?
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg max-w-xs">
            I'm good, thanks!
          </div>
        </div>
        {/* Add more messages here */}
      </div>
      {/* Input area */}
      <div className="px-6 py-4 border-t border-gray-200 bg-slate-50">
        <form className="flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 outline-none focus:border-blue-400"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#6abfdb] text-white rounded-lg font-semibold hover:bg-[#5a9bcf] transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default MessageArea