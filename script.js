const contacts = [
  {
    id: 1,
    name: "Joy",
    online: true,
    unread: 2,

    messages: [
      {
        text: "Hello Mark 👋",
        type: "received",
        time: "12:10"
      },

      {
        text: "Hi Joy! How are you?",
        type: "sent",
        time: "12:11"
      },

      {
        text: "I'm doing great. How about you?",
        type: "received",
        time: "12:12"
      }
    ]
  },

  {
    id: 2,
    name: "David",
    online: true,
    unread: 0,

    messages: [
      {
        text: "Are we still meeting today?",
        type: "received",
        time: "11:35"
      },

      {
        text: "Yes, definitely.",
        type: "sent",
        time: "11:37"
      }
    ]
  },

  {
    id: 3,
    name: "Sarah",
    online: false,
    unread: 1,

    messages: [
      {
        text: "I sent the document.",
        type: "received",
        time: "10:20"
      }
    ]
  },

  {
    id: 4,
    name: "Michael",
    online: true,
    unread: 0,

    messages: [
      {
        text: "That was hilarious 😂",
        type: "received",
        time: "Yesterday"
      },

      {
        text: "I know right 😂",
        type: "sent",
        time: "Yesterday"
      }
    ]
  },

  {
    id: 5,
    name: "Grace",
    online: false,
    unread: 0,

    messages: [
      {
        text: "See you tomorrow!",
        type: "received",
        time: "Yesterday"
      }
    ]
  }
];


const contactList =
  document.getElementById("contactList");

const searchInput =
  document.getElementById("searchInput");

const activeChat =
  document.getElementById("activeChat");

const emptyChat =
  document.getElementById("emptyChat");

const activeAvatar =
  document.getElementById("activeAvatar");

const activeName =
  document.getElementById("activeName");

const activeStatus =
  document.getElementById("activeStatus");

const messagesContainer =
  document.getElementById(
    "messagesContainer"
  );

const messageInput =
  document.getElementById(
    "messageInput"
  );

const sendBtn =
  document.getElementById("sendBtn");

const emojiBtn =
  document.getElementById("emojiBtn");

const menuBtn =
  document.getElementById("menuBtn");

const newChatBtn =
  document.getElementById("newChatBtn");

const backBtn =
  document.getElementById("backBtn");

const chatApp =
  document.querySelector(".chat-app");


let activeContactId = null;


/* --------------------------
   RENDER CONTACTS
--------------------------- */

function renderContacts(
  contactArray = contacts
) {

  contactList.innerHTML = "";

  contactArray.forEach(contact => {

    const contactElement =
      document.createElement("div");

    contactElement.className =
      "contact";

    if (
      contact.id ===
      activeContactId
    ) {
      contactElement.classList.add(
        "active"
      );
    }

    const latestMessage =
      contact.messages[
        contact.messages.length - 1
      ];

    contactElement.innerHTML = `
      <div class="avatar">

        ${contact.name.charAt(0)}

        ${
          contact.online
            ? '<span class="online-dot"></span>'
            : ""
        }

      </div>

      <div class="contact-info">

        <div class="contact-top">

          <span class="contact-name">
            ${contact.name}
          </span>

          <span class="contact-time">
            ${latestMessage?.time || ""}
          </span>

        </div>

        <div class="contact-preview">
          ${latestMessage?.text || "No messages"}
        </div>

      </div>

      ${
        contact.unread > 0
          ? `
            <span class="unread">
              ${contact.unread}
            </span>
          `
          : ""
      }
    `;

    contactElement.addEventListener(
      "click",
      () => {
        openConversation(
          contact.id
        );
      }
    );

    contactList.appendChild(
      contactElement
    );

  });

}


/* --------------------------
   OPEN CHAT
--------------------------- */

function openConversation(contactId) {

  activeContactId = contactId;

  const contact =
    contacts.find(
      person =>
        person.id === contactId
    );

  if (!contact) {
    return;
  }

  contact.unread = 0;

  emptyChat.classList.add(
    "hidden"
  );

  activeChat.classList.remove(
    "hidden"
  );

  activeAvatar.textContent =
    contact.name.charAt(0);

  activeName.textContent =
    contact.name;

  activeStatus.textContent =
    contact.online
      ? "Online"
      : "Offline";

  activeStatus.style.color =
    contact.online
      ? "#23a047"
      : "#777";

  renderMessages(contact);

  renderContacts();

  chatApp.classList.add(
    "mobile-chat-open"
  );

}


/* --------------------------
   RENDER MESSAGES
--------------------------- */

function renderMessages(contact) {

  messagesContainer.innerHTML =
    "";

  contact.messages.forEach(
    message => {

      const row =
        document.createElement(
          "div"
        );

      row.className =
        `message-row ${message.type}`;

      row.innerHTML = `
        <div class="message">

          <div class="message-text">
            ${escapeHTML(message.text)}
          </div>

          <span class="message-time">
            ${message.time}
          </span>

        </div>
      `;

      messagesContainer.appendChild(
        row
      );

    }
  );

  scrollMessagesToBottom();

}


/* --------------------------
   SEND MESSAGE
--------------------------- */

function sendMessage() {

  const text =
    messageInput.value.trim();

  if (
    text === "" ||
    activeContactId === null
  ) {
    return;
  }

  const contact =
    contacts.find(
      person =>
        person.id === activeContactId
    );

  const now =
    new Date();

  const time =
    now.toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit"
      }
    );

  contact.messages.push({
    text: text,
    type: "sent",
    time: time
  });

  messageInput.value = "";

  glowButton(sendBtn);

  renderMessages(contact);

  renderContacts();


  /* SIMULATED REPLY */

  simulateReply(contact);

}


/* --------------------------
   FAKE REPLY
--------------------------- */

function simulateReply(contact) {

  const replies = [
    "Okay 😊",
    "Sounds good!",
    "Nice!",
    "I'll get back to you.",
    "That's great.",
    "Haha 😂",
    "Sure!",
    "I understand."
  ];

  setTimeout(() => {

    const reply =
      replies[
        Math.floor(
          Math.random() *
          replies.length
        )
      ];

    const now =
      new Date();

    const time =
      now.toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit"
        }
      );

    contact.messages.push({
      text: reply,
      type: "received",
      time: time
    });

    if (
      activeContactId ===
      contact.id
    ) {

      renderMessages(contact);

    } else {

      contact.unread++;

    }

    renderContacts();

  }, 1200);

}


/* --------------------------
   BUTTON EVENTS
--------------------------- */

sendBtn.addEventListener(
  "click",
  sendMessage
);


messageInput.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Enter"
    ) {

      sendMessage();

    }

  }
);


emojiBtn.addEventListener(
  "click",
  () => {

    glowButton(emojiBtn);

    messageInput.value += "😊";

    messageInput.focus();

  }
);


menuBtn.addEventListener(
  "click",
  () => {

    glowButton(menuBtn);

    alert(
      "More chat options can be added here."
    );

  }
);


newChatBtn.addEventListener(
  "click",
  () => {

    glowButton(newChatBtn);

    alert(
      "New chat feature can be connected to your user database."
    );

  }
);


backBtn.addEventListener(
  "click",
  () => {

    chatApp.classList.remove(
      "mobile-chat-open"
    );

  }
);


/* --------------------------
   SEARCH
--------------------------- */

searchInput.addEventListener(
  "input",
  event => {

    const searchText =
      event.target.value
        .toLowerCase()
        .trim();

    const filtered =
      contacts.filter(
        contact =>
          contact.name
            .toLowerCase()
            .includes(searchText)
      );

    renderContacts(filtered);

  }
);


/* --------------------------
   GLOW
--------------------------- */

function glowButton(button) {

  button.classList.add(
    "glow"
  );

  setTimeout(() => {

    button.classList.remove(
      "glow"
    );

  }, 400);

}


/* --------------------------
   SCROLL
--------------------------- */

function scrollMessagesToBottom() {

  messagesContainer.scrollTop =
    messagesContainer.scrollHeight;

}


/* --------------------------
   SECURITY
--------------------------- */

function escapeHTML(text) {

  const div =
    document.createElement("div");

  div.textContent = text;

  return div.innerHTML;

}


/* START APP */

renderContacts();