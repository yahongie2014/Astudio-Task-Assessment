# 👨&zwj;💻 Technical-Assessment-Astudio ([Link](https://www.notion.so/Full-Stack-Task-AStudio-2888c72afd7580c7bae4ec182a2fc64b?source=copy_link))

# 1.Backend

```cmd
composer create-project laravel/laravel Backend
```

```cmd
php artisan make:model -m Project && php artisan make:controller ProjectController --model=Project
```

```cmd
php artisan migrate
```

```cmd
php artisan db:seed
```

```composer
composer require laravel/breeze && composer require nunomaduro/collision
```

```cmd
php artisan vendor:publish && php artisan breeze:install
```

```cmd
  php artisan route:list

  POST            api/login ........................................................................................................................................................................ generated::tDl3ByTf7v6g6tIC › API\AuthController@login
  POST            api/logout ...................................................................................................................................................................... generated::4bwUZ5ijci4EwhQO › API\AuthController@logout
  GET|HEAD        api/projects ............................................................................................................................................................................... projects.index › API\ProjectController@index
  POST            api/projects ............................................................................................................................................................................... projects.store › API\ProjectController@store
  POST            api/projects/delete ......................................................................................................................................................... generated::K19uZfFSQqcKcy1n › API\ProjectController@destroy
  POST            api/projects/update .......................................................................................................................................................... generated::LmY817e29ba9X9f7 › API\ProjectController@update
  GET|HEAD        api/projects/{project} ....................................................................................................................................................................... projects.show › API\ProjectController@show
  PUT|PATCH       api/projects/{project} ................................................................................................................................................................... projects.update › API\ProjectController@update
  DELETE          api/projects/{project} ................................................................................................................................................................. projects.destroy › API\ProjectController@destroy
  POST            api/register .................................................................................................................................................................. generated::zW1CvWfouRmkXNML › API\AuthController@register
  GET|HEAD        api/timesheets ......................................................................................................................................................................... timesheets.index › API\TimesheetController@index
  POST            api/timesheets ......................................................................................................................................................................... timesheets.store › API\TimesheetController@store
  POST            api/timesheets/delete ..................................................................................................................................................... generated::i0IjYJ1GGbINhfF6 › API\TimesheetController@destroy
  POST            api/timesheets/update ...................................................................................................................................................... generated::sG1MP1o1I7r2fh8R › API\TimesheetController@update
  GET|HEAD        api/timesheets/{timesheet} ............................................................................................................................................................... timesheets.show › API\TimesheetController@show
  PUT|PATCH       api/timesheets/{timesheet} ........................................................................................................................................................... timesheets.update › API\TimesheetController@update
  DELETE          api/timesheets/{timesheet} ......................................................................................................................................................... timesheets.destroy › API\TimesheetController@destroy
  GET|HEAD        api/users ........................................................................................................................................................................................ users.index › API\UserController@index
  POST            api/users ........................................................................................................................................................................................ users.store › API\UserController@store
  POST            api/users/delete ............................................................................................................................................................... generated::r3yEyYtEY1FLLqVN › API\UserController@destroy
  POST            api/users/update ................................................................................................................................................................ generated::YNagEB8Ap9zR8jpo › API\UserController@update
  GET|HEAD        api/users/{user} ................................................................................................................................................................................... users.show › API\UserController@show
  PUT|PATCH       api/users/{user} ............................................................................................................................................................................... users.update › API\UserController@update
  DELETE          api/users/{user} ............................................................................................................................................................................. users.destroy › API\UserController@destroy
```

```cmd
php artisan serve
```

Will Debloy on ([Offline](http://localhost:8000)) or ([online](https://astudio-task-assessment-production.up.railway.app/))

# API Documentation

HERE - ([online](https://documenter.getpostman.com/view/2836787/2sB3QKtAm1))

```Demo auth :post | endpoint :  api/auth/login
{
    "email": "john@example.com",
    "password": "password123"
}
```

```Demo Project :post | endpoint : api/projects  | edit-endpoint: api/projects/1
{
    "name": "Mobile Redesign",
    "department": "IT",
    "start_date": "2025-01-01",
    "end_date": "2025-06-30",
    "status": "active"
}
```

## ERD Design

![alt text](https://github.com/yahongie2014/Astudio-Task-Assessment/blob/main/Docs/Erd.png)

## 2.FrontEnd

```cmd
npm create vite@latest Frontend && cd Frontend && npm i

```

## List of packages

```
"@hello-pangea/dnd": "^18.0.1"
"@mui/icons-material": "^6.1.3"
"@mui/material": "^6.1.3"
"@tanstack/react-query": "^5.51.15"
"axios": "^1.7.4"
"vitejs/plugin-react"
```

# Create Vite Config

```cmd
cp .env.example .env
```

# Deploy By Vercel Git Hook

[VERCEL Online !](https://astudio-two.vercel.app/)

```

```

![alt text](https://github.com/yahongie2014/Astudio-Task-Assessment/blob/main/Docs/dataTable.png)

## Authors

[Website](https://www.coder79.me/)
| [Linkedin](https://www.linkedin.com/in/devahmedsaeed/)
| [Youtube](https://www.youtube.com/AhmedSaeedcoder79/)
