import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://workout-planner1.p.rapidapi.com/customized',
  params: {
    time: '30',
    equipment: 'dumbbells',
    muscle: 'biceps',
    fitness_level: 'beginner',
    fitness_goals: 'strength'
  },
  headers: {
    'X-RapidAPI-Key': 'c9b1089231msh48d7a20986f44dbp155701jsn27c488772ae3',
    'X-RapidAPI-Host': 'workout-planner1.p.rapidapi.com'
  }
};

try {
	const response = await axios.request(options);
	console.log(response.data);
} catch (error) {
	console.error(error);
}