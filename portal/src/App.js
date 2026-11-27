
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

import Login from './components/Login';
import TicketForm from './components/TicketForm';
import SearchFilter from './components/SearchFilter';
import TicketList from './components/TicketList';
import Pagination from './components/Pagination';
import TicketDetails from './components/TicketDetails';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [tickets, setTickets] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAgent, setIsAgent] = useState(false);

  const [agents, setAgents] = useState([]);
  const [assignAgent, setAssignAgent] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('IT Support');
  const [priority, setPriority] = useState('Medium');

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [editId, setEditId] = useState(null);

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);


  const login = (e) => {
    e.preventDefault();

    axios.post('http://127.0.0.1:8000/api/login/', {
      username: username,
      password: password
    })
      .then(res => {
        localStorage.setItem('access', res.data.access);
        localStorage.setItem('refresh', res.data.refresh);

        setIsAgent(username === 'agent1');
        setLoggedIn(true);

        alert('Login Successful');

        axios.get('http://127.0.0.1:8000/api/agents/', {
          headers: {
            Authorization: `Bearer ${res.data.access}`
          }
        })
          .then(agentRes => {
            setAgents(agentRes.data);
          });

        axios.get('http://127.0.0.1:8000/api/tickets/', {
          headers: {
            Authorization: `Bearer ${res.data.access}`
          }
        })
          .then(ticketRes => {
            setTickets(ticketRes.data);
          });
      })
      .catch(err => {
        console.log(err);
        alert('Login Failed');
      });
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');

    setLoggedIn(false);
    setIsAgent(false);
    setTickets([]);
    setAgents([]);
    setSelectedTicket(null);
    setComments([]);
    setUsername('');
    setPassword('');
    setEditId(null);
  };

  // RESET FORM
  const resetForm = () => {
    setEditId(null);
    setTitle('');
    setDescription('');
    setCategory('IT Support');
    setPriority('Medium');
  };

  // CREATE TICKET
  const createTicket = (e) => {
    e.preventDefault();

    axios.post('http://127.0.0.1:8000/api/tickets/', {
      title: title,
      description: description,
      category: category,
      priority: priority,
      status: 'Open',
      user: 3
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(res => {
        alert('Ticket Created Successfully');

        setTickets([...tickets, res.data]);
        resetForm();
      })
      .catch(err => {
        console.log(err);
        alert('Ticket Failed');
      });
  };

  // EDIT TICKET
  const editTicket = () => {
    setTitle(selectedTicket.title);
    setDescription(selectedTicket.description);
    setCategory(selectedTicket.category);
    setPriority(selectedTicket.priority);

    setEditId(selectedTicket.id);
    setSelectedTicket(null);
  };

  // UPDATE TICKET
  const updateTicket = (e) => {
    e.preventDefault();

    axios.put(`http://127.0.0.1:8000/api/tickets/${editId}/`, {
      title: title,
      description: description,
      category: category,
      priority: priority,
      status: 'Open',
      user: 3
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(res => {
        alert('Ticket Updated Successfully');

        setTickets(tickets.map(ticket =>
          ticket.id === editId ? res.data : ticket
        ));

        resetForm();
      })
      .catch(err => {
        console.log(err);
        alert('Update Failed');
      });
  };

  // DELETE TICKET
  const deleteTicket = (id) => {
    axios.delete(`http://127.0.0.1:8000/api/tickets/delete/${id}/`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(() => {
        alert('Ticket Deleted Successfully');

        setTickets(tickets.filter(ticket => ticket.id !== id));
        setSelectedTicket(null);
      })
      .catch(err => {
        console.log(err);
        alert('Delete Failed');
      });
  };

  // ASSIGN TICKET
  const assignTicket = (ticketId) => {
    axios.put(`http://127.0.0.1:8000/api/tickets/assign/${ticketId}/`, {
      assigned_agent: assignAgent
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(res => {
        alert('Agent Assigned Successfully');

        setTickets(tickets.map(ticket =>
          ticket.id === ticketId ? res.data : ticket
        ));

        setSelectedTicket(res.data);
      })
      .catch(err => {
        console.log(err);
        alert('Assign Failed');
      });
  };

  // UPDATE STATUS
  const updateStatus = (status) => {
    axios.put(`http://127.0.0.1:8000/api/tickets/${selectedTicket.id}/`, {
      title: selectedTicket.title,
      description: selectedTicket.description,
      category: selectedTicket.category,
      priority: selectedTicket.priority,
      status: status,
      user: selectedTicket.user
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(res => {
        alert('Status Updated Successfully');

        setTickets(tickets.map(ticket =>
          ticket.id === selectedTicket.id ? res.data : ticket
        ));

        setSelectedTicket(res.data);
      })
      .catch(err => {
        console.log(err);
        alert('Status Update Failed');
      });
  };

  // GET COMMENTS
  const getComments = (ticketId) => {
    axios.get(`http://127.0.0.1:8000/api/tickets/${ticketId}/comments/`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(res => {
        setComments(res.data);
      })
      .catch(err => {
        console.log(err);
      });
  };

  // ADD COMMENT
  const addComment = (isInternal) => {
    axios.post(`http://127.0.0.1:8000/api/tickets/${selectedTicket.id}/comments/`, {
      message: commentText,
      is_internal: isInternal
    }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('access')}`
      }
    })
      .then(() => {
        setCommentText('');
        getComments(selectedTicket.id);

        alert('Comment Added');
      })
      .catch(err => {
        console.log(err);
        alert('Comment Failed');
      });
  };

  // SEARCH AND FILTER
  const filteredTickets = tickets
    .filter(ticket =>
      ticket.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(ticket =>
      filterStatus === 'All' || ticket.status === filterStatus
    );

  // PAGINATION
  const totalPages = Math.ceil(filteredTickets.length / 5);

  const startIndex = (currentPage - 1) * 5;

  const currentTickets = filteredTickets.slice(
    startIndex,
    startIndex + 5
  );

  // VIEW DETAILS
  const viewTicketDetails = (ticket) => {
    setSelectedTicket(ticket);
    getComments(ticket.id);
    setCommentText('');

    setAssignAgent(
      ticket.assigned_agent ? String(ticket.assigned_agent) : ''
    );
  };

  // CLOSE DETAILS
  const closeDetails = () => {
    setSelectedTicket(null);
    setComments([]);
    setCommentText('');
  };

  return (
    <div>
      <h1>Employee Support Portal</h1>

      {!loggedIn && (
        <Login
          username={username}
          setUsername={setUsername}
          password={password}
          setPassword={setPassword}
          login={login}
        />
      )}

      {loggedIn && (
        <>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>

          {!isAgent && (
            <TicketForm
              editId={editId}
              title={title}
              setTitle={setTitle}
              description={description}
              setDescription={setDescription}
              category={category}
              setCategory={setCategory}
              priority={priority}
              setPriority={setPriority}
              handleSubmit={editId ? updateTicket : createTicket}
              cancelEdit={resetForm}
            />
          )}

          <h2>
            {isAgent ? 'Agent Dashboard' : 'Employee Dashboard'}
          </h2>

          <p>Total Tickets: {tickets.length}</p>

          <p>
            Open Tickets: {
              tickets.filter(ticket => ticket.status === 'Open').length
            }
          </p>

          <p>
            In Progress Tickets: {
              tickets.filter(ticket => ticket.status === 'In Progress').length
            }
          </p>

          <p>
            Resolved Tickets: {
              tickets.filter(ticket => ticket.status === 'Resolved').length
            }
          </p>

          <p>
            Closed Tickets: {
              tickets.filter(ticket => ticket.status === 'Closed').length
            }
          </p>

          <h2>{isAgent ? 'All Tickets' : 'My Tickets'}</h2>

          <SearchFilter
            search={search}
            setSearch={setSearch}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            setCurrentPage={setCurrentPage}
          />

          <TicketList
            tickets={currentTickets}
            onViewDetails={viewTicketDetails}
          />

          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />

          <TicketDetails
            selectedTicket={selectedTicket}
            comments={comments}
            isAgent={isAgent}
            commentText={commentText}
            setCommentText={setCommentText}
            addComment={addComment}
            editTicket={editTicket}
            deleteTicket={deleteTicket}
            agents={agents}
            assignAgent={assignAgent}
            setAssignAgent={setAssignAgent}
            assignTicket={assignTicket}
            updateStatus={updateStatus}
            closeDetails={closeDetails}
          />
        </>
      )}
    </div>
  );
}

export default App;
