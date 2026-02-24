// Global state management
let currentUser = {
    id: 1,
    name: "John Doe",
    username: "@johndoe",
    email: "john.doe@example.com",
    bio: "Digital Creator | Tech Enthusiast | Traveler",
    profilePic: "https://ui-avatars.com/api/?name=John+Doe&background=1877f2&color=fff&size=40",
    followers: 336000,
    following: 230,
    posts: 184
};

let posts = [];
let notifications = [];
let friendRequests = [];
let messages = [];
let onlineUsers = [];
let suggestions = [];
let currentMedia = null;
let mediaType = null;
let isLoadingPosts = false;
let page = 1;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Hide loading screen after 1.5 seconds
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1500);

    loadInitialData();
    setupEventListeners();
    loadPosts();
    updateStats();
    startRealTimeSimulation();
}

function loadInitialData() {
    // Load sample posts
    posts = [
        {
            id: 1,
            userId: 2,
            userName: "Sarah Johnson",
            userPic: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=42b72a&color=fff&size=40",
            content: "Just finished an amazing hike! 🏔️ The views were absolutely breathtaking. Can't wait to share more photos! #Nature #Hiking",
            time: "2 hours ago",
            likes: 124,
            comments: [
                {
                    id: 101,
                    userId: 3,
                    userName: "Mike Wilson",
                    userPic: "https://ui-avatars.com/api/?name=Mike+Wilson&background=f7b731&color=fff&size=30",
                    text: "Looks amazing! Where was this?",
                    time: "1 hour ago"
                },
                {
                    id: 102,
                    userId: 4,
                    userName: "Emma Davis",
                    userPic: "https://ui-avatars.com/api/?name=Emma+Davis&background=dc3545&color=fff&size=30",
                    text: "Incredible view! 😍",
                    time: "45 minutes ago"
                }
            ],
            liked: false,
            saved: false,
            media: {
                type: 'image',
                url: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600'
            }
        },
        {
            id: 2,
            userId: 3,
            userName: "Tech News Daily",
            userPic: "https://ui-avatars.com/api/?name=Tech+News&background=1877f2&color=fff&size=40",
            content: "Breaking: New AI breakthrough in healthcare! AI model can now predict diseases with 95% accuracy. This could revolutionize early diagnosis and treatment. #AI #Healthcare #Technology",
            time: "5 hours ago",
            likes: 892,
            comments: [],
            liked: true,
            saved: false,
            media: null
        },
        {
            id: 3,
            userId: 4,
            userName: "Emma Davis",
            userPic: "https://ui-avatars.com/api/?name=Emma+Davis&background=dc3545&color=fff&size=40",
            content: "Check out my new video tutorial on Web Development! 🚀 Learn how to build modern websites with HTML, CSS, and JavaScript.",
            time: "8 hours ago",
            likes: 345,
            comments: [
                {
                    id: 103,
                    userId: 1,
                    userName: "John Doe",
                    userPic: "https://ui-avatars.com/api/?name=John+Doe&background=1877f2&color=fff&size=30",
                    text: "Great tutorial! Very helpful.",
                    time: "4 hours ago"
                }
            ],
            liked: false,
            saved: true,
            media: {
                type: 'video',
                url: 'https://www.w3schools.com/html/mov_bbb.mp4'
            }
        }
    ];

    // Load sample friend requests
    friendRequests = [
        {
            id: 101,
            name: "Emma Davis",
            profilePic: "https://ui-avatars.com/api/?name=Emma+Davis&background=dc3545&color=fff&size=40",
            time: "2 hours ago",
            mutualFriends: 12
        },
        {
            id: 102,
            name: "James Wilson",
            profilePic: "https://ui-avatars.com/api/?name=James+Wilson&background=28a745&color=fff&size=40",
            time: "5 hours ago",
            mutualFriends: 8
        }
    ];

    // Load sample suggestions
    suggestions = [
        {
            id: 201,
            name: "Sarah Johnson",
            profilePic: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=42b72a&color=fff&size=40",
            mutualFriends: 15
        },
        {
            id: 202,
            name: "Mike Wilson",
            profilePic: "https://ui-avatars.com/api/?name=Mike+Wilson&background=f7b731&color=fff&size=40",
            mutualFriends: 23
        },
        {
            id: 203,
            name: "Alex Thompson",
            profilePic: "https://ui-avatars.com/api/?name=Alex+Thompson&background=17a2b8&color=fff&size=40",
            mutualFriends: 7
        }
    ];

    // Load sample notifications
    notifications = [
        {
            id: 301,
            type: 'like',
            user: 'Sarah Johnson',
            content: 'liked your post',
            time: '10 minutes ago',
            read: false
        },
        {
            id: 302,
            type: 'comment',
            user: 'Mike Wilson',
            content: 'commented on your photo',
            time: '30 minutes ago',
            read: false
        },
        {
            id: 303,
            type: 'friend_request',
            user: 'Emma Davis',
            content: 'sent you a friend request',
            time: '1 hour ago',
            read: true
        }
    ];

    // Load sample online users
    onlineUsers = [
        { id: 1, name: 'Alex Thompson', online: true },
        { id: 2, name: 'Sarah Johnson', online: true },
        { id: 3, name: 'Mike Wilson', online: true }
    ];

    // Update UI with initial data
    updateFriendRequestsUI();
    updateSuggestionsUI();
    updateOnlineFriendsUI();
    updateNotificationBadge();
    updateMessageBadge();
    updateRequestBadge();
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 500));
    }

    // Close modals on outside click
    window.onclick = function(event) {
        const mediaModal = document.getElementById('mediaModal');
        const profileModal = document.getElementById('profileModal');
        const settingsModal = document.getElementById('settingsModal');
        const notificationsPanel = document.getElementById('notificationsPanel');

        if (event.target === mediaModal) {
            closeModal();
        }
        if (event.target === profileModal) {
            closeProfileModal();
        }
        if (event.target === settingsModal) {
            closeSettings();
        }
        if (!event.target.closest('.notifications-panel') && !event.target.closest('#notificationBell')) {
            if (notificationsPanel) {
                notificationsPanel.style.display = 'none';
            }
        }
    };

    // Infinite scroll
    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1000) {
            loadMorePosts();
        }
    });
}

// Post Functions
function createPost() {
    const content = document.getElementById('postContent');
    if (!content || !content.value.trim()) {
        showToast('Please write something to post!', 'warning');
        return;
    }

    const newPost = {
        id: posts.length + 1,
        userId: currentUser.id,
        userName: currentUser.name,
        userPic: currentUser.profilePic,
        content: content.value.trim(),
        time: 'Just now',
        likes: 0,
        comments: [],
        liked: false,
        saved: false,
        media: currentMedia
    };

    posts.unshift(newPost);
    content.value = '';
    currentMedia = null;
    
    // Update post count
    currentUser.posts++;
    updateStats();
    
    loadPosts();
    showToast('Post created successfully!', 'success');
    
    // Simulate real-time notification
    setTimeout(() => {
        addNotification({
            type: 'post',
            user: 'System',
            content: 'Your post has been published!'
        });
    }, 2000);
}

function loadPosts() {
    const container = document.getElementById('postsContainer');
    if (!container) return;

    container.innerHTML = '';
    
    if (posts.length === 0) {
        container.innerHTML = '<div class="no-posts">No posts yet. Be the first to post!</div>';
        return;
    }

    posts.forEach(post => {
        container.appendChild(createPostElement(post));
    });
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post-card';
    postDiv.id = `post-${post.id}`;
    postDiv.setAttribute('data-post-id', post.id);
    
    let mediaHTML = '';
    if (post.media) {
        if (post.media.type === 'image') {
            mediaHTML = `
                <div class="post-media" onclick="openImage('${post.media.url}')">
                    <img src="${post.media.url}" alt="Post media" loading="lazy">
                </div>
            `;
        } else if (post.media.type === 'video') {
            mediaHTML = `
                <div class="post-media">
                    <video src="${post.media.url}" controls></video>
                </div>
            `;
        }
    }
    
    let commentsHTML = '';
    if (post.comments && post.comments.length > 0) {
        commentsHTML = '<div class="comment-section">';
        post.comments.forEach(comment => {
            commentsHTML += `
                <div class="comment">
                    <img src="${comment.userPic}" alt="${comment.userName}" class="comment-pic">
                    <div class="comment-content">
                        <div class="comment-user" onclick="showUserProfile(${comment.userId})">${comment.userName}</div>
                        <div class="comment-text">${comment.text}</div>
                        <div class="comment-time">${comment.time}</div>
                    </div>
                </div>
            `;
        });
        commentsHTML += '</div>';
    }
    
    postDiv.innerHTML = `
        <div class="post-header" onclick="showUserProfile(${post.userId})">
            <img src="${post.userPic}" alt="${post.userName}" class="post-user-pic">
            <div class="post-user-info">
                <h4>${post.userName}</h4>
                <span class="post-time">${post.time}</span>
            </div>
        </div>
        <div class="post-content">${post.content.replace(/#(\w+)/g, '<span class="hashtag" onclick="searchTrend(\'#$1\')">#$1</span>')}</div>
        ${mediaHTML}
        <div class="post-stats">
            <span><i class="fas fa-heart" style="color: ${post.likes > 0 ? '#dc3545' : '#65676b'}"></i> ${post.likes} likes</span>
            <span><i class="fas fa-comment"></i> ${post.comments.length} comments</span>
        </div>
        <div class="post-actions-bar">
            <button class="post-action ${post.liked ? 'liked' : ''}" onclick="likePost(${post.id})">
                <i class="fas ${post.liked ? 'fa-heart' : 'fa-heart'}"></i> Like
            </button>
            <button class="post-action" onclick="commentOnPost(${post.id})">
                <i class="fas fa-comment"></i> Comment
            </button>
            <button class="post-action" onclick="sharePost(${post.id})">
                <i class="fas fa-share"></i> Share
            </button>
        </div>
        <div class="comment-section">
            <div class="comment-input">
                <img src="${currentUser.profilePic}" alt="Your pic" class="comment-pic">
                <input type="text" placeholder="Write a comment..." id="comment-${post.id}" onkeypress="handleCommentKeypress(event, ${post.id})">
            </div>
            ${commentsHTML}
        </div>
    `;
    
    return postDiv;
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    
    // Update UI
    const postElement = document.getElementById(`post-${postId}`);
    if (postElement) {
        const likeBtn = postElement.querySelector('.post-action:first-child');
        likeBtn.classList.toggle('liked');
        
        const likesSpan = postElement.querySelector('.post-stats span:first-child');
        likesSpan.innerHTML = `<i class="fas fa-heart" style="color: ${post.likes > 0 ? '#dc3545' : '#65676b'}"></i> ${post.likes} likes`;
    }
    
    // Show toast
    if (post.liked) {
        showToast(`Liked ${post.userName}'s post!`, 'success');
        
        // Add notification for post owner (simulate)
        if (post.userId !== currentUser.id) {
            addNotification({
                type: 'like',
                user: currentUser.name,
                content: `liked your post: "${post.content.substring(0, 30)}${post.content.length > 30 ? '...' : ''}"`
            });
        }
    }
}

function commentOnPost(postId) {
    const commentInput = document.getElementById(`comment-${postId}`);
    if (commentInput) {
        commentInput.focus();
    }
}

function handleCommentKeypress(event, postId) {
    if (event.key === 'Enter') {
        const commentInput = event.target;
        const commentText = commentInput.value.trim();
        
        if (!commentText) {
            showToast('Please write a comment!', 'warning');
            return;
        }
        
        const post = posts.find(p => p.id === postId);
        if (!post) return;
        
        const newComment = {
            id: Date.now(),
            userId: currentUser.id,
            userName: currentUser.name,
            userPic: currentUser.profilePic,
            text: commentText,
            time: 'Just now'
        };
        
        post.comments.push(newComment);
        
        // Refresh post
        const postElement = document.getElementById(`post-${postId}`);
        if (postElement) {
            postElement.replaceWith(createPostElement(post));
        }
        
        commentInput.value = '';
        showToast('Comment added!', 'success');
        
        // Add notification for post owner
        if (post.userId !== currentUser.id) {
            addNotification({
                type: 'comment',
                user: currentUser.name,
                content: `commented on your post: "${commentText.substring(0, 30)}${commentText.length > 30 ? '...' : ''}"`
            });
        }
    }
}

function sharePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    // Simulate sharing
    showToast(`Post shared to your timeline!`, 'success');
    
    // Add notification
    addNotification({
        type: 'share',
        user: 'System',
        content: `You shared a post from ${post.userName}`
    });
}

function loadMorePosts() {
    if (isLoadingPosts) return;
    
    isLoadingPosts = true;
    document.getElementById('loadingMore').style.display = 'flex';
    
    // Simulate loading more posts
    setTimeout(() => {
        page++;
        isLoadingPosts = false;
        document.getElementById('loadingMore').style.display = 'none';
    }, 1500);
}

// Media Upload Functions
function openMediaUpload(type) {
    mediaType = type;
    const modal = document.getElementById('mediaModal');
    const fileInput = document.getElementById('fileInput');
    
    if (modal) {
        modal.style.display = 'block';
        if (fileInput) {
            fileInput.accept = type === 'image' ? 'image/*' : type === 'video' ? 'video/*' : '*/*';
        }
    }
}

function closeModal() {
    const modal = document.getElementById('mediaModal');
    const preview = document.getElementById('uploadPreview');
    const progress = document.getElementById('uploadProgress');
    const fileInput = document.getElementById('fileInput');
    
    if (modal) modal.style.display = 'none';
    if (preview) preview.innerHTML = '';
    if (progress) progress.style.display = 'none';
    if (fileInput) fileInput.value = '';
    
    currentMedia = null;
    mediaType = null;
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    handleFiles(file);
}

function handleFiles(file) {
    if (!file) return;
    
    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showToast('File too large! Maximum size is 10MB.', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('uploadPreview');
        const progress = document.getElementById('uploadProgress');
        const progressBar = document.getElementById('progressBar');
        
        if (file.type.startsWith('image/')) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            currentMedia = {
                type: 'image',
                url: e.target.result,
                name: file.name
            };
        } else if (file.type.startsWith('video/')) {
            preview.innerHTML = `<video src="${e.target.result}" controls></video>`;
            currentMedia = {
                type: 'video',
                url: e.target.result,
                name: file.name
            };
        } else {
            preview.innerHTML = `<div class="file-info"><i class="fas fa-file"></i> ${file.name} (${(file.size / 1024).toFixed(2)} KB)</div>`;
            currentMedia = {
                type: 'file',
                url: e.target.result,
                name: file.name,
                size: file.size
            };
        }
        
        // Show upload progress
        progress.style.display = 'block';
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    progress.style.display = 'none';
                    progressBar.style.width = '0%';
                }, 500);
            } else {
                width += 10;
                progressBar.style.width = width + '%';
            }
        }, 100);
    };
    reader.readAsDataURL(file);
}

function uploadMedia() {
    if (!currentMedia) {
        showToast('Please select a file first!', 'warning');
        return;
    }
    
    closeModal();
    document.getElementById('postContent').focus();
    showToast('Media ready to post!', 'success');
}

// Friend Request Functions
function sendFriendRequest(userId) {
    showToast('Friend request sent!', 'success');
    
    // Add notification
    addNotification({
        type: 'friend_request',
        user: currentUser.name,
        content: 'sent you a friend request'
    });
}

function acceptFriendRequest(requestId) {
    const request = friendRequests.find(r => r.id === requestId);
    if (!request) return;
    
    friendRequests = friendRequests.filter(r => r.id !== requestId);
    showToast(`You are now friends with ${request.name}!`, 'success');
    
    // Update following count
    currentUser.following++;
    updateStats();
    
    updateFriendRequestsUI();
    updateRequestBadge();
    
    // Add notification
    addNotification({
        type: 'friend_accepted',
        user: 'System',
        content: `You are now friends with ${request.name}`
    });
}

function declineFriendRequest(requestId) {
    friendRequests = friendRequests.filter(r => r.id !== requestId);
    updateFriendRequestsUI();
    updateRequestBadge();
    showToast('Friend request declined', 'info');
}

function updateFriendRequestsUI() {
    const requestsList = document.getElementById('friendRequestsList');
    const requestBadge = document.getElementById('friendRequestBadge');
    
    if (!requestsList) return;
    
    if (friendRequests.length === 0) {
        requestsList.innerHTML = '<div class="no-items">No pending requests</div>';
        if (requestBadge) requestBadge.textContent = '0';
        return;
    }
    
    let html = '';
    friendRequests.forEach(request => {
        html += `
            <div class="request-item">
                <img src="${request.profilePic}" alt="${request.name}">
                <div class="request-info">
                    <span class="request-name">${request.name}</span>
                    <span class="request-time">${request.time}</span>
                    <span class="request-mutual">${request.mutualFriends} mutual friends</span>
                </div>
                <div class="request-actions">
                    <button class="accept-btn" onclick="acceptFriendRequest(${request.id})"><i class="fas fa-check"></i></button>
                    <button class="decline-btn" onclick="declineFriendRequest(${request.id})"><i class="fas fa-times"></i></button>
                </div>
            </div>
        `;
    });
    
    requestsList.innerHTML = html;
    if (requestBadge) requestBadge.textContent = friendRequests.length;
}

function updateSuggestionsUI() {
    const suggestionsList = document.getElementById('suggestionsList');
    if (!suggestionsList) return;
    
    if (suggestions.length === 0) {
        suggestionsList.innerHTML = '<div class="no-items">No suggestions</div>';
        return;
    }
    
    let html = '';
    suggestions.forEach(suggestion => {
        html += `
            <div class="suggestion-item">
                <img src="${suggestion.profilePic}" alt="${suggestion.name}">
                <div class="suggestion-info">
                    <span class="suggestion-name">${suggestion.name}</span>
                    <span class="suggestion-mutual">${suggestion.mutualFriends} mutual friends</span>
                </div>
                <button class="add-friend-btn" onclick="sendFriendRequest(${suggestion.id})">
                    <i class="fas fa-user-plus"></i>
                </button>
            </div>
        `;
    });
    
    suggestionsList.innerHTML = html;
}

function updateOnlineFriendsUI() {
    const onlineList = document.getElementById('onlineFriendsList');
    if (!onlineList) return;
    
    if (onlineUsers.length === 0) {
        onlineList.innerHTML = '<div class="no-items">No friends online</div>';
        return;
    }
    
    let html = '';
    onlineUsers.forEach(user => {
        html += `
            <div class="online-item" onclick="showUserProfile(${user.id})">
                <span class="online-indicator"></span>
                <img src="https://ui-avatars.com/api/?name=${user.name.replace(' ', '+')}&background=28a745&color=fff&size=35" alt="${user.name}">
                <span>${user.name}</span>
            </div>
        `;
    });
    
    onlineList.innerHTML = html;
}

// Notification Functions
function toggleNotifications() {
    const panel = document.getElementById('notificationsPanel');
    if (!panel) return;
    
    if (panel.style.display === 'block') {
        panel.style.display = 'none';
    } else {
        panel.style.display = 'block';
        loadNotifications();
    }
}

function loadNotifications() {
    const list = document.getElementById('notificationsList');
    if (!list) return;
    
    if (notifications.length === 0) {
        list.innerHTML = '<div class="no-items">No notifications</div>';
        return;
    }
    
    let html = '';
    notifications.forEach(notif => {
        html += `
            <div class="notification-item ${notif.read ? '' : 'unread'}" onclick="markNotificationRead(${notif.id})">
                <div class="notification-icon">
                    <i class="fas ${getNotificationIcon(notif.type)}"></i>
                </div>
                <div class="notification-content">
                    <div class="notification-text">
                        <strong>${notif.user}</strong> ${notif.content}
                    </div>
                    <div class="notification-time">${notif.time}</div>
                </div>
            </div>
        `;
    });
    
    list.innerHTML = html;
}

function getNotificationIcon(type) {
    switch(type) {
        case 'like': return 'fa-heart';
        case 'comment': return 'fa-comment';
        case 'friend_request': return 'fa-user-plus';
        case 'friend_accepted': return 'fa-handshake';
        case 'post': return 'fa-newspaper';
        case 'share': return 'fa-share';
        default: return 'fa-bell';
    }
}

function addNotification(notification) {
    const newNotif = {
        id: Date.now(),
        ...notification,
        time: 'Just now',
        read: false
    };
    
    notifications.unshift(newNotif);
    
    // Keep only last 50 notifications
    if (notifications.length > 50) {
        notifications = notifications.slice(0, 50);
    }
    
    updateNotificationBadge();
    
    // Show toast for new notification
    showToast(`${notification.user} ${notification.content}`, 'info');
}

function markNotificationRead(notificationId) {
    const notif = notifications.find(n => n.id === notificationId);
    if (notif) {
        notif.read = true;
        updateNotificationBadge();
        loadNotifications();
    }
}

function markAllRead() {
    notifications.forEach(n => n.read = true);
    updateNotificationBadge();
    loadNotifications();
    showToast('All notifications marked as read', 'success');
}

function updateNotificationBadge() {
    const badge = document.getElementById('notificationBadge');
    if (!badge) return;
    
    const unreadCount = notifications.filter(n => !n.read).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'inline' : 'none';
}

function updateMessageBadge() {
    const badge = document.getElementById('messageBadge');
    if (!badge) return;
    
    const unreadCount = messages.filter(m => !m.read).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'inline' : 'none';
}

function updateRequestBadge() {
    const badge = document.getElementById('requestBadge');
    if (!badge) return;
    
    badge.textContent = friendRequests.length;
    badge.style.display = friendRequests.length > 0 ? 'inline' : 'none';
}

// Profile Functions
function showProfile() {
    const modal = document.getElementById('profileModal');
    if (!modal) return;
    
    // Update profile stats
    document.getElementById('modalPostCount').textContent = currentUser.posts;
    document.getElementById('modalFollowerCount').textContent = formatNumber(currentUser.followers);
    document.getElementById('modalFollowingCount').textContent = currentUser.following;
    
    // Load profile content
    showProfileTab('posts');
    
    modal.style.display = 'block';
}

function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
}

function showProfileTab(tab) {
    const content = document.getElementById('profileContent');
    if (!content) return;
    
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load content based on tab
    switch(tab) {
        case 'posts':
            const userPosts = posts.filter(p => p.userId === currentUser.id);
            if (userPosts.length === 0) {
                content.innerHTML = '<div class="no-items">No posts yet</div>';
            } else {
                let html = '<div class="profile-posts">';
                userPosts.forEach(post => {
                    html += `
                        <div class="profile-post" onclick="viewPost(${post.id})">
                            ${post.media ? `<img src="${post.media.url}" alt="Post">` : '<div class="post-text">' + post.content.substring(0, 50) + '...</div>'}
                        </div>
                    `;
                });
                html += '</div>';
                content.innerHTML = html;
            }
            break;
            
        case 'photos':
            const photos = posts.filter(p => p.media && p.media.type === 'image');
            if (photos.length === 0) {
                content.innerHTML = '<div class="no-items">No photos yet</div>';
            } else {
                let html = '<div class="profile-photos">';
                photos.forEach(photo => {
                    html += `
                        <div class="profile-photo" onclick="viewPost(${photo.id})">
                            <img src="${photo.media.url}" alt="Photo">
                        </div>
                    `;
                });
                html += '</div>';
                content.innerHTML = html;
            }
            break;
            
        case 'friends':
            content.innerHTML = '<div class="no-items">Coming soon...</div>';
            break;
    }
}

function editProfile() {
    closeProfileModal();
    openSettings();
    showSettingsTab('account');
}

// Settings Functions
function openSettings() {
    document.getElementById('settingsModal').style.display = 'block';
    showSettingsTab('account');
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function showSettingsTab(tab) {
    const content = document.getElementById('settingsContent');
    if (!content) return;
    
    // Update active tab
    document.querySelectorAll('.settings-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load content based on tab
    switch(tab) {
        case 'account':
            content.innerHTML = `
                <div class="setting-item">
                    <label>Name</label>
                    <input type="text" value="${currentUser.name}" id="settingsName">
                </div>
                <div class="setting-item">
                    <label>Email</label>
                    <input type="email" value="${currentUser.email}" id="settingsEmail">
                </div>
                <div class="setting-item">
                    <label>Bio</label>
                    <input type="text" value="${currentUser.bio}" id="settingsBio">
                </div>
                <button class="post-submit-btn" onclick="saveSettings()">Save Changes</button>
            `;
            break;
            
        case 'privacy':
            content.innerHTML = `
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Private Account
                    </label>
                    <small>Only approved followers can see your posts</small>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Show Activity Status
                    </label>
                </div>
                <div class="setting-item">
                    <label>Who can see your posts?</label>
                    <select>
                        <option>Public</option>
                        <option selected>Friends Only</option>
                        <option>Only Me</option>
                    </select>
                </div>
            `;
            break;
            
        case 'notifications':
            content.innerHTML = `
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Push Notifications
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Email Notifications
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Likes
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Comments
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" checked> Friend Requests
                    </label>
                </div>
            `;
            break;
    }
}

function saveSettings() {
    const name = document.getElementById('settingsName');
    const email = document.getElementById('settingsEmail');
    const bio = document.getElementById('settingsBio');
    
    if (name) currentUser.name = name.value;
    if (email) currentUser.email = email.value;
    if (bio) currentUser.bio = bio.value;
    
    showToast('Settings saved successfully!', 'success');
    closeSettings();
}

// Privacy Settings
function openPrivacySettings() {
    closeSettings();
    openSettings();
    showSettingsTab('privacy');
}

// Search Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const resultsContainer = document.getElementById('searchResults');
    
    if (!resultsContainer) return;
    
    if (query.length < 2) {
        resultsContainer.classList.remove('show');
        return;
    }
    
    // Simulate search results
    const searchResults = [
        { id: 1, name: 'Sarah Johnson', username: '@sarahj', type: 'user' },
        { id: 2, name: 'Mike Wilson', username: '@mikew', type: 'user' },
        { id: 3, name: 'Emma Davis', username: '@emmad', type: 'user' },
        { id: 4, name: '#AIRevolution', username: '12.5K posts', type: 'hashtag' }
    ].filter(item => 
        item.name.toLowerCase().includes(query) || 
        (item.username && item.username.toLowerCase().includes(query))
    );
    
    if (searchResults.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results">No results found</div>';
    } else {
        let html = '';
        searchResults.forEach(result => {
            if (result.type === 'user') {
                html += `
                    <div class="search-result-item" onclick="showUserProfile(${result.id})">
                        <img src="https://ui-avatars.com/api/?name=${result.name.replace(' ', '+')}&background=1877f2&color=fff&size=40" alt="${result.name}">
                        <div class="search-result-info">
                            <h4>${result.name}</h4>
                            <p>${result.username}</p>
                        </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="search-result-item" onclick="searchTrend('${result.name}')">
                        <div class="search-result-info">
                            <h4>${result.name}</h4>
                            <p>${result.username}</p>
                        </div>
                    </div>
                `;
            }
        });
        resultsContainer.innerHTML = html;
    }
    
    resultsContainer.classList.add('show');
}

function searchTrend(trend) {
    document.getElementById('searchInput').value = trend;
    showToast(`Searching for ${trend}...`, 'info');
    document.getElementById('searchResults').classList.remove('show');
}

// Navigation Functions
function showFeed(type) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    event.target.closest('.nav-link').classList.add('active');
    
    if (type === 'home') {
        loadPosts();
    } else if (type === 'friends') {
        showToast('Friends feed coming soon!', 'info');
    }
}

function showMessages() {
    showToast('Messages feature coming soon!', 'info');
}

function showEvents() {
    showToast('Events feature coming soon!', 'info');
}

function showSaved() {
    const savedPosts = posts.filter(p => p.saved);
    if (savedPosts.length === 0) {
        showToast('No saved posts', 'info');
    } else {
        showToast(`You have ${savedPosts.length} saved posts`, 'info');
    }
}

function showFriendRequests() {
    document.getElementById('rightSidebar').scrollIntoView({ behavior: 'smooth' });
}

function showUserProfile(userId) {
    if (userId === currentUser.id) {
        showProfile();
    } else {
        showToast(`Viewing profile of user ${userId}`, 'info');
    }
}

function viewPost(postId) {
    const postElement = document.getElementById(`post-${postId}`);
    if (postElement) {
        postElement.scrollIntoView({ behavior: 'smooth' });
        postElement.style.animation = 'pulse 0.5s';
        setTimeout(() => {
            postElement.style.animation = '';
        }, 500);
    }
}

function openImage(url) {
    window.open(url, '_blank');
}

// Utility Functions
function updateStats() {
    document.getElementById('postCount').textContent = formatNumber(currentUser.posts);
    document.getElementById('followerCount').textContent = formatNumber(currentUser.followers);
    document.getElementById('followingCount').textContent = currentUser.following;
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    
    toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 3000);
}

function logout() {
    showToast('Logging out...', 'info');
    setTimeout(() => {
        window.location.reload();
    }, 1500);
}

// Real-time Simulation
function startRealTimeSimulation() {
    // Simulate new notifications
    setInterval(() => {
        if (Math.random() > 0.7) {
            const randomNotif = getRandomNotification();
            addNotification(randomNotif);
        }
    }, 30000);
    
    // Simulate online users changing
    setInterval(() => {
        updateOnlineUsers();
    }, 20000);
    
    // Simulate new friend request
    setInterval(() => {
        if (Math.random() > 0.8 && friendRequests.length < 5) {
            const newRequest = getRandomFriendRequest();
            friendRequests.push(newRequest);
            updateFriendRequestsUI();
            updateRequestBadge();
            
            addNotification({
                type: 'friend_request',
                user: newRequest.name,
                content: 'sent you a friend request'
            });
        }
    }, 45000);
}

function getRandomNotification() {
    const types = ['like', 'comment', 'share'];
    const users = ['Sarah Johnson', 'Mike Wilson', 'Emma Davis', 'Alex Thompson'];
    const type = types[Math.floor(Math.random() * types.length)];
    const user = users[Math.floor(Math.random() * users.length)];
    
    let content = '';
    switch(type) {
        case 'like':
            content = 'liked your post';
            break;
        case 'comment':
            content = 'commented on your photo';
            break;
        case 'share':
            content = 'shared your post';
            break;
    }
    
    return {
        type,
        user,
        content
    };
}

function getRandomFriendRequest() {
    const names = ['Rachel Green', 'Ross Geller', 'Monica Geller', 'Chandler Bing', 'Phoebe Buffay'];
    const name = names[Math.floor(Math.random() * names.length)];
    
    return {
        id: Date.now(),
        name: name,
        profilePic: `https://ui-avatars.com/api/?name=${name.replace(' ', '+')}&background=28a745&color=fff&size=40`,
        time: 'Just now',
        mutualFriends: Math.floor(Math.random() * 20)
    };
}

function updateOnlineUsers() {
    const names = ['Alex Thompson', 'Sarah Johnson', 'Mike Wilson', 'Emma Davis', 'Rachel Green', 'Ross Geller'];
    onlineUsers = [];
    
    // Randomly select 2-4 online users
    const count = Math.floor(Math.random() * 3) + 2;
    for (let i = 0; i < count; i++) {
        const randomName = names[Math.floor(Math.random() * names.length)];
        if (!onlineUsers.find(u => u.name === randomName)) {
            onlineUsers.push({
                id: 1000 + i,
                name: randomName,
                online: true
            });
        }
    }
    
    updateOnlineFriendsUI();
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .no-items, .no-results {
        text-align: center;
        padding: 30px;
        color: var(--text-secondary);
        font-style: italic;
    }
    
    .hashtag {
        color: var(--primary-color);
        cursor: pointer;
    }
    
    .hashtag:hover {
        text-decoration: underline;
    }
    
    .profile-posts, .profile-photos {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
    }
    
    .profile-post, .profile-photo {
        aspect-ratio: 1;
        background: var(--light-color);
        border-radius: 8px;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.2s;
    }
    
    .profile-post:hover, .profile-photo:hover {
        transform: scale(1.05);
    }
    
    .profile-post img, .profile-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .profile-post .post-text {
        padding: 10px;
        font-size: 12px;
        color: var(--text-secondary);
    }
    
    .file-info {
        padding: 20px;
        text-align: center;
        background: var(--light-color);
        border-radius: 8px;
    }
    
    .file-info i {
        font-size: 24px;
        color: var(--primary-color);
        margin-right: 10px;
    }
`;
document.head.appendChild(style);