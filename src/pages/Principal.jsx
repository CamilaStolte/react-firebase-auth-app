import { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import './Principal.css';

const Principal = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'usuarios', user.uid));
          
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          } else {
            setError('Dados do usuário não encontrados.');
          }
        } catch (error) {
          console.error('Erro ao buscar dados do usuário:', error);
          setError('Erro ao carregar dados do usuário.');
        }
      } else {
        navigate('/');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      setError('Erro ao fazer logout.');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    if (dateString.includes('/')) {
      const [day, month, year] = dateString.split('/');
      if (day && month && year && day.length <= 2 && month.length <= 2 && year.length === 4) {
        const dayNum = parseInt(day);
        const monthNum = parseInt(month);
        const yearNum = parseInt(year);
        
        if (dayNum >= 1 && dayNum <= 31 && monthNum >= 1 && monthNum <= 12 && yearNum >= 1900) {
          return dateString;
        }
      }
    }
    
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('pt-BR');
    }
    
    return dateString;
  };

  if (loading) {
    return (
      <div className="principal-container">
        <div className="loading">Carregando...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="principal-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="principal-container">
      <div className="principal-card">
        <div className="header">
          <h2>Página Principal</h2>
          <button onClick={handleLogout} className="logout-button">
            Sair
          </button>
        </div>
        
        {userData && (
          <div className="user-info">
            <h3>Dados do Usuário</h3>
            
            <div className="info-item">
              <span className="label">Nome:</span>
              <span className="value">{userData.nome}</span>
            </div>
            
            <div className="info-item">
              <span className="label">Sobrenome:</span>
              <span className="value">{userData.sobrenome}</span>
            </div>
            
            <div className="info-item">
              <span className="label">Data de Nascimento:</span>
              <span className="value">{formatDate(userData.dataNascimento)}</span>
            </div>
            
            <div className="info-item">
              <span className="label">E-mail:</span>
              <span className="value">{userData.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Principal;