use actix_cors::Cors;
use actix_web::{guard, web, App, HttpResponse, HttpServer, Result};
use async_graphql::http::{playground_source, GraphQLPlaygroundConfig};
use async_graphql::{EmptySubscription, Schema};
use async_graphql_actix_web::{Request, Response};
use graphql::repository::Repository;
use sqlx::{Pool, Postgres};

use graphql::{AssetSchema, MutationRoot, QueryRoot};

async fn graphql(schema: web::Data<AssetSchema>, req: Request) -> Response {
    schema.execute(req.into_inner()).await.into()
}

async fn playground() -> Result<HttpResponse> {
    Ok(HttpResponse::Ok()
        .content_type("text/html; charset=utf-8")
        .body(playground_source(
            GraphQLPlaygroundConfig::new("/api/graphql").subscription_endpoint("/"),
        )))
}

#[actix_web::main]
async fn main() -> Result<(), std::io::Error> {
    let postgres_pool: Pool<Postgres> = Pool::connect("postgres://postgres:postgres@db/app")
        .await
        .unwrap();

    let repo = Repository::new(postgres_pool);

    let schema = Schema::build(
        QueryRoot::default(),
        MutationRoot::default(),
        EmptySubscription,
    )
    .data(repo)
    .finish();

    HttpServer::new(move || {
        let cors = Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header();

        App::new()
            .data(schema.clone())
            .wrap(cors)
            .service(
                web::resource("/api/graphql")
                    .guard(guard::Post())
                    .to(graphql),
            )
            .service(
                web::resource("/playground")
                    .guard(guard::Get())
                    .to(playground),
            )
    })
    .bind("0.0.0.0:8000")?
    .run()
    .await
}
