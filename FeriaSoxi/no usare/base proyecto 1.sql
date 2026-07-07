create database testbuses
use testbuses

-- rol
create table rol
(
id_rol int identity(1,1) not null,
nombre varchar(50) not null
);

-- usuario
-- google oauth provee: google_id, nombre, correo, foto_perfil
create table usuario
(
id_usuario int identity(1,1) not null,
google_id varchar(255) unique not null,
nombre varchar(100) not null,
correo varchar(100) unique not null,
foto_perfil varchar(255) null,
id_rol int not null default 1,
fecha_creacion datetime2 default sysutcdatetime(),
activo bit default 1
);

-- publicacion
create table publicacion
(
id_publicacion int identity(1,1) not null,
id_usuario int not null,
descripcion nvarchar(max) null,
fecha_publicacion datetime2 default sysutcdatetime()
);

-- publicacion_imagen
-- multiples imagenes por publicacion con orden definido
create table publicacion_imagen
(
id_imagen int identity(1,1) not null,
id_publicacion int not null,
url_imagen varchar(500) not null,
orden int default 1
);

-- like
-- un usuario solo puede dar like una vez por publicacion (pk compuesta)
create table likejips
(
id_usuario int not null,
id_publicacion int not null,
fecha_like datetime2 default sysutcdatetime()
);

-- ruta
create table ruta
(
id_ruta int identity(1,1) not null,
nombre_ruta varchar(100) not null,
precio decimal(10,2) not null,
activo bit default 1
);

-- parada
create table parada
(
id_parada int identity(1,1) not null,
nombre_parada varchar(100) not null,
latitud decimal(10,8) not null,
longitud decimal(11,8) not null
);

-- ruta_parada
-- tiempo_estimado: minutos desde la parada anterior
create table ruta_parada
(
id_ruta int not null,
id_parada int not null,
orden_parada int not null,
tiempo_estimado int not null
);

--pk---------------------------------------------------------------------------------------------------------

alter table rol add constraint pk_rol primary key (id_rol);
alter table usuario add constraint pk_usuario primary key (id_usuario);
alter table publicacion add constraint pk_publicacion primary key (id_publicacion);
alter table publicacion_imagen add constraint pk_publicacion_imagen primary key (id_imagen);
alter table likejips add constraint pk_like primary key (id_usuario, id_publicacion);
alter table ruta add constraint pk_ruta primary key (id_ruta);
alter table parada add constraint pk_parada primary key (id_parada);
alter table ruta_parada add constraint pk_ruta_parada primary key (id_ruta, id_parada);

--fk---------------------------------------------------------------------------------------------------------

alter table usuario add constraint fk_usuario_rol foreign key(id_rol)
references rol(id_rol);

alter table publicacion add constraint fk_publicacion_usuario foreign key(id_usuario)
references usuario(id_usuario);

alter table publicacion_imagen add constraint fk_publicacion_imagen_publicacion foreign key(id_publicacion)
references publicacion(id_publicacion) on delete cascade;

alter table likejips add constraint fk_like_usuario foreign key(id_usuario)
references usuario(id_usuario) on delete cascade;

--no action en ves de cascade porque sql no deja que varias rutas lleguen a la misma tabla 
alter table likejips add constraint fk_like_publicacion foreign key(id_publicacion)
references publicacion(id_publicacion) on delete no action;

alter table ruta_parada add constraint fk_ruta_parada_ruta foreign key(id_ruta)
references ruta(id_ruta) on delete cascade;

alter table ruta_parada add constraint fk_ruta_parada_parada foreign key(id_parada)
references parada(id_parada);

--indices---------------------------------------------------------------------

create index idx_publicacion_usuario on publicacion(id_usuario);
create index idx_publicacion_imagen on publicacion_imagen(id_publicacion);
create index idx_like_publicacion on likejips(id_publicacion);
create index idx_ruta_parada_ruta on ruta_parada(id_ruta);

--control de usuarios activos / inactivos------------------------------------------------------------------------
-- activo = 1 -> el usuario puede usar la app
-- activo = 0 -> el usuario queda bloqueado y no puede hacer nada de eso

go
create function fn_usuario_esta_activo(@id_usuario int)
returns bit
as
begin
    declare @activo bit;

    select @activo = activo
    from usuario
    where id_usuario = @id_usuario;

    return isnull(@activo, 0);
end;
go


---------------------------------------------------INSERCION DE DATOS------------------------------------------------------------------------------------------------

-- ROL------------------------------------------------------------------------------
set identity_insert rol on;

insert into rol (id_rol, nombre) values
(1, 'administrador'),
(2, 'usuario');

set identity_insert rol off;
go

-- USUARIO---------------------------------------------------------------------------------------------------------------------
insert into usuario (google_id, nombre, correo, foto_perfil, id_rol, activo) values
('g-1001', 'Carlos Martinez', 'carlos.martinez@gmail.com', 'https://example.com/fotos/carlos.jpg', 1, 1),
('g-1002', 'Maria Lopez', 'maria.lopez@gmail.com', 'https://example.com/fotos/maria.jpg', 2, 1),
('g-1003', 'Jose Hernandez', 'jose.hernandez@gmail.com', NULL, 2, 1),
('g-1004', 'Ana Gonzalez', 'ana.gonzalez@gmail.com', 'https://example.com/fotos/ana.jpg', 2, 0), -- inactivo para probar el trigger
('g-1005', 'Luis Ramirez', 'luis.ramirez@gmail.com', NULL, 2, 1);


-- PUBLICACION----------------------------------------------------------------------------------------------------------------------------
insert into publicacion (id_usuario, descripcion) values
(1, 'Ruta puntual hoy, llego rapido al centro'),
(2, 'El bus se demoro bastante en la parada de la universidad'),
(3, 'Excelente servicio, chofer muy amable'),
(5, 'Bus lleno en hora pico, recomiendo salir mas temprano');

-- PUBLICACION_IMAGEN------------------------------------------------------------------------------
insert into publicacion_imagen (id_publicacion, url_imagen, orden) values
(1, 'https://example.com/img/pub1_1.jpg', 1),
(1, 'https://example.com/img/pub1_2.jpg', 2),
(2, 'https://example.com/img/pub2_1.jpg', 1),
(3, 'https://example.com/img/pub3_1.jpg', 1),
(4, 'https://example.com/img/pub4_1.jpg', 1),
(4, 'https://example.com/img/pub4_2.jpg', 2);

-- LIKE----------------------------------------------------------------------------------------
insert into likejips (id_usuario, id_publicacion) values
(1, 2),
(2, 1),
(3, 1),
(5, 1),
(5, 3),
(1, 3);

-- RUTA-----------------------------------------------------------------------------------------------
insert into ruta (nombre_ruta, precio, activo) values
('Ruta Centro - Universidad', 0.35, 1),
('Ruta Norte - Sur', 0.40, 1),
('Ruta Mercado - Terminal', 0.30, 1);

-- PARADA-----------------------------------------------------------------------------------------------------
insert into parada (nombre_parada, latitud, longitud) values
('Parada Centro', 13.69294000, -89.21820000),
('Parada Universidad', 13.71500000, -89.20300000),
('Parada Mercado Central', 13.69800000, -89.19100000),
('Parada Terminal Sur', 13.66700000, -89.21400000),
('Parada Norte', 13.72500000, -89.18800000);

-- RUTA_PARADA-----------------------------------------------------------------------------------------------------
insert into ruta_parada (id_ruta, id_parada, orden_parada, tiempo_estimado) values
(1, 1, 1, 0),
(1, 2, 2, 15),
(2, 5, 1, 0),
(2, 4, 2, 25),
(3, 3, 1, 0),
(3, 4, 2, 20);

select * from rol
select * from usuario
select * from publicacion
select * from publicacion_imagen
select * from likejips
select * from ruta
select * from parada
select * from ruta_parada
