/* tslint:disable */
/* eslint-disable */
/**
 * Timeweb Cloud API
 * # Введение API Timeweb Cloud позволяет вам управлять ресурсами в облаке программным способом с использованием обычных HTTP-запросов.  Множество функций, которые доступны в панели управления Timeweb Cloud, также доступны через API, что позволяет вам автоматизировать ваши собственные сценарии.  В этой документации сперва будет описан общий дизайн и принципы работы API, а после этого конкретные конечные точки. Также будут приведены примеры запросов к ним.   ## Запросы Запросы должны выполняться по протоколу `HTTPS`, чтобы гарантировать шифрование транзакций. Поддерживаются следующие методы запроса: |Метод|Применение| |--- |--- | |GET|Извлекает данные о коллекциях и отдельных ресурсах.| |POST|Для коллекций создает новый ресурс этого типа. Также используется для выполнения действий с конкретным ресурсом.| |PUT|Обновляет существующий ресурс.| |PATCH|Некоторые ресурсы поддерживают частичное обновление, то есть обновление только части атрибутов ресурса, в этом случае вместо метода PUT будет использован PATCH.| |DELETE|Удаляет ресурс.|  Методы `POST`, `PUT` и `PATCH` могут включать объект в тело запроса с типом содержимого `application/json`.  ### Параметры в запросах Некоторые коллекции поддерживают пагинацию, поиск или сортировку в запросах. В параметрах запроса требуется передать: - `limit` — обозначает количество записей, которое необходимо вернуть  - `offset` — указывает на смещение, относительно начала списка  - `search` — позволяет указать набор символов для поиска  - `sort` — можно задать правило сортировки коллекции  ## Ответы Запросы вернут один из следующих кодов состояния ответа HTTP:  |Статус|Описание| |--- |--- | |200 OK|Действие с ресурсом было выполнено успешно.| |201 Created|Ресурс был успешно создан. При этом ресурс может быть как уже готовым к использованию, так и находиться в процессе запуска.| |204 No Content|Действие с ресурсом было выполнено успешно, и ответ не содержит дополнительной информации в теле.| |400 Bad Request|Был отправлен неверный запрос, например, в нем отсутствуют обязательные параметры и т. д. Тело ответа будет содержать дополнительную информацию об ошибке.| |401 Unauthorized|Ошибка аутентификации.| |403 Forbidden|Аутентификация прошла успешно, но недостаточно прав для выполнения действия.| |404 Not Found|Запрашиваемый ресурс не найден.| |409 Conflict|Запрос конфликтует с текущим состоянием.| |423 Locked|Ресурс из запроса заблокирован от применения к нему указанного метода.| |429 Too Many Requests|Был достигнут лимит по количеству запросов в единицу времени.| |500 Internal Server Error|При выполнении запроса произошла какая-то внутренняя ошибка. Чтобы решить эту проблему, лучше всего создать тикет в панели управления.|  ### Структура успешного ответа Все конечные точки будут возвращать данные в формате `JSON`. Ответы на `GET`-запросы будут иметь на верхнем уровне следующую структуру атрибутов:  |Название поля|Тип|Описание| |--- |--- |--- | |[entity_name]|object, object[], string[], number[], boolean|Динамическое поле, которое будет меняться в зависимости от запрашиваемого ресурса и будет содержать все атрибуты, необходимые для описания этого ресурса. Например, при запросе списка баз данных будет возвращаться поле `dbs`, а при запросе конкретного облачного сервера `server`. Для некоторых конечных точек в ответе может возвращаться сразу несколько ресурсов.| |meta|object|Опционально. Объект, который содержит вспомогательную информацию о ресурсе. Чаще всего будет встречаться при запросе коллекций и содержать поле `total`, которое будет указывать на количество элементов в коллекции.| |response_id|string|Опционально. В большинстве случаев в ответе будет содержаться ID ответа в формате UUIDv4, который однозначно указывает на ваш запрос внутри нашей системы. Если вам потребуется задать вопрос нашей поддержке, приложите к вопросу этот ID— так мы сможем найти ответ на него намного быстрее. Также вы можете использовать этот ID, чтобы убедиться, что это новый ответ на запрос и результат не был получен из кэша.|  Пример запроса на получение списка SSH-ключей: ```     HTTP/2.0 200 OK     {       \"ssh_keys\":[           {             \"body\":\"ssh-rsa AAAAB3NzaC1sdfghjkOAsBwWhs= example@device.local\",             \"created_at\":\"2021-09-15T19:52:27Z\",             \"expired_at\":null,             \"id\":5297,             \"is_default\":false,             \"name\":\"example@device.local\",             \"used_at\":null,             \"used_by\":[]           }       ],       \"meta\":{           \"total\":1       },       \"response_id\":\"94608d15-8672-4eed-8ab6-28bd6fa3cdf7\"     } ```  ### Структура ответа с ошибкой |Название поля|Тип|Описание| |--- |--- |--- | |status_code|number|Короткий числовой идентификатор ошибки.| |error_code|string|Короткий текстовый идентификатор ошибки, который уточняет числовой идентификатор и удобен для программной обработки. Самый простой пример — это код `not_found` для ошибки 404.| |message|string, string[]|Опционально. В большинстве случаев в ответе будет содержаться человекочитаемое подробное описание ошибки или ошибок, которые помогут понять, что нужно исправить.| |response_id|string|Опционально. В большинстве случае в ответе будет содержаться ID ответа в формате UUIDv4, который однозначно указывает на ваш запрос внутри нашей системы. Если вам потребуется задать вопрос нашей поддержке, приложите к вопросу этот ID — так мы сможем найти ответ на него намного быстрее.|  Пример: ```     HTTP/2.0 403 Forbidden     {       \"status_code\": 403,       \"error_code\":  \"forbidden\",       \"message\":     \"You do not have access for the attempted action\",       \"response_id\": \"94608d15-8672-4eed-8ab6-28bd6fa3cdf7\"     } ```  ## Статусы ресурсов Важно учесть, что при создании большинства ресурсов внутри платформы вам будет сразу возвращен ответ от сервера со статусом `200 OK` или `201 Created` и ID созданного ресурса в теле ответа, но при этом этот ресурс может быть ещё в *состоянии запуска*.  Для того чтобы понять, в каком состоянии сейчас находится ваш ресурс, мы добавили поле `status` в ответ на получение информации о ресурсе.  Список статусов будет отличаться в зависимости от типа ресурса. Увидеть поддерживаемый список статусов вы сможете в описании каждого конкретного ресурса.     ## Ограничение скорости запросов (Rate Limiting) Чтобы обеспечить стабильность для всех пользователей, Timeweb Cloud защищает API от всплесков входящего трафика, анализируя количество запросов c каждого аккаунта к каждой конечной точке.  Если ваше приложение отправляет более 20 запросов в секунду на одну конечную точку, то для этого запроса API может вернуть код состояния HTTP `429 Too Many Requests`.   ## Аутентификация Доступ к API осуществляется с помощью JWT-токена. Токенами можно управлять внутри панели управления Timeweb Cloud в разделе *API и Terraform*.  Токен необходимо передавать в заголовке каждого запроса в формате: ```   Authorization: Bearer $TIMEWEB_CLOUD_TOKEN ```  ## Формат примеров API Примеры в этой документации описаны с помощью `curl`, HTTP-клиента командной строки. На компьютерах `Linux` и `macOS` обычно по умолчанию установлен `curl`, и он доступен для загрузки на всех популярных платформах, включая `Windows`.  Каждый пример разделен на несколько строк символом `\\`, который совместим с `bash`. Типичный пример выглядит так: ```   curl -X PATCH      -H \"Content-Type: application/json\"      -H \"Authorization: Bearer $TIMEWEB_CLOUD_TOKEN\"      -d \'{\"name\":\"Cute Corvus\",\"comment\":\"Development Server\"}\'      \"https://api.timeweb.cloud/api/v1/dedicated/1051\" ``` - Параметр `-X` задает метод запроса. Для согласованности метод будет указан во всех примерах, даже если он явно не требуется для методов `GET`. - Строки `-H` задают требуемые HTTP-заголовки. - Примеры, для которых требуется объект JSON в теле запроса, передают требуемые данные через параметр `-d`.  Чтобы использовать приведенные примеры, не подставляя каждый раз в них свой токен, вы можете добавить токен один раз в переменные окружения в вашей консоли. Например, на `Linux` это можно сделать с помощью команды:  ``` TIMEWEB_CLOUD_TOKEN=\"token\" ```  После этого токен будет автоматически подставляться в ваши запросы.  Обратите внимание, что все значения в этой документации являются примерами. Не полагайтесь на IDы операционных систем, тарифов и т.д., используемые в примерах. Используйте соответствующую конечную точку для получения значений перед созданием ресурсов.   ## Версионирование API построено согласно принципам [семантического версионирования](https://semver.org/lang/ru). Это значит, что мы гарантируем обратную совместимость всех изменений в пределах одной мажорной версии.  Мажорная версия каждой конечной точки обозначается в пути запроса, например, запрос `/api/v1/servers` указывает, что этот метод имеет версию 1.
 *
 * The version of the OpenAPI document: 1.0.0
 * Contact: info@timeweb.cloud
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */


import * as runtime from '../runtime';
import type {
  ComponentsSchemasBaseError,
  GcScansListResponse,
  GetAccountDeductions403Response,
  GetFinances400Response,
  GetFinances401Response,
  GetFinances429Response,
  GetFinances500Response,
  GetImage404Response,
  RegistriesResponse,
  RegistryEdit,
  RegistryIn,
  RegistryResponse,
  RepositoriesResponse,
  RepositoriesTagsResponse,
  RetentionRulesListResponse,
  RetentionRulesResponse,
  SchemasPresetsResponse,
  StartGcScanResponse,
  UpdateRetentionRulesIn,
} from '../models/index';
import {
    ComponentsSchemasBaseErrorFromJSON,
    ComponentsSchemasBaseErrorToJSON,
    GcScansListResponseFromJSON,
    GcScansListResponseToJSON,
    GetAccountDeductions403ResponseFromJSON,
    GetAccountDeductions403ResponseToJSON,
    GetFinances400ResponseFromJSON,
    GetFinances400ResponseToJSON,
    GetFinances401ResponseFromJSON,
    GetFinances401ResponseToJSON,
    GetFinances429ResponseFromJSON,
    GetFinances429ResponseToJSON,
    GetFinances500ResponseFromJSON,
    GetFinances500ResponseToJSON,
    GetImage404ResponseFromJSON,
    GetImage404ResponseToJSON,
    RegistriesResponseFromJSON,
    RegistriesResponseToJSON,
    RegistryEditFromJSON,
    RegistryEditToJSON,
    RegistryInFromJSON,
    RegistryInToJSON,
    RegistryResponseFromJSON,
    RegistryResponseToJSON,
    RepositoriesResponseFromJSON,
    RepositoriesResponseToJSON,
    RepositoriesTagsResponseFromJSON,
    RepositoriesTagsResponseToJSON,
    RetentionRulesListResponseFromJSON,
    RetentionRulesListResponseToJSON,
    RetentionRulesResponseFromJSON,
    RetentionRulesResponseToJSON,
    SchemasPresetsResponseFromJSON,
    SchemasPresetsResponseToJSON,
    StartGcScanResponseFromJSON,
    StartGcScanResponseToJSON,
    UpdateRetentionRulesInFromJSON,
    UpdateRetentionRulesInToJSON,
} from '../models/index';

export interface CreateRegistryRequest {
    registryIn: RegistryIn;
}

export interface DeleteRegistryRequest {
    registryId: number;
}

export interface GetRegistryRequest {
    registryId: number;
}

export interface GetRegistryGcScanReportRequest {
    registryId: number;
    scanId: number;
    lang?: GetRegistryGcScanReportLangEnum;
    tz?: string;
}

export interface GetRegistryGcScansRequest {
    registryId: number;
    limit?: number;
    offset?: number;
}

export interface GetRegistryRepositoriesRequest {
    registryId: number;
}

export interface GetRegistryRepositoriesTagsRequest {
    registryId: number;
}

export interface GetRegistryRetentionRulesRequest {
    registryId: number;
}

export interface StartRegistryGcScanRequest {
    registryId: number;
}

export interface UpdateRegistryRequest {
    registryId: number;
    registryEdit: RegistryEdit;
}

export interface UpdateRegistryRetentionRulesRequest {
    registryId: number;
    updateRetentionRulesIn: UpdateRetentionRulesIn;
}

/**
 * 
 */
export class ContainerRegistryApi extends runtime.BaseAPI {

    /**
     * Чтобы создать реестр, отправьте POST-запрос на `/api/v1/container-registry`.
     * Создание реестра
     */
    async createRegistryRaw(requestParameters: CreateRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RegistryResponse>> {
        if (requestParameters.registryIn === null || requestParameters.registryIn === undefined) {
            throw new runtime.RequiredError('registryIn','Required parameter requestParameters.registryIn was null or undefined when calling createRegistry.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry`,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: RegistryInToJSON(requestParameters.registryIn),
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RegistryResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы создать реестр, отправьте POST-запрос на `/api/v1/container-registry`.
     * Создание реестра
     */
    async createRegistry(requestParameters: CreateRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RegistryResponse> {
        const response = await this.createRegistryRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы удалить реестр, отправьте DELETE-запрос в `/api/v1/container-registry/{registry_id}`
     * Удаление реестра
     */
    async deleteRegistryRaw(requestParameters: DeleteRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling deleteRegistry.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.VoidApiResponse(response);
    }

    /**
     * Чтобы удалить реестр, отправьте DELETE-запрос в `/api/v1/container-registry/{registry_id}`
     * Удаление реестра
     */
    async deleteRegistry(requestParameters: DeleteRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
        await this.deleteRegistryRaw(requestParameters, initOverrides);
    }

    /**
     * Чтобы получить список реестров, отправьте GET-запрос на `/api/v1/container-registry`.
     * Получение списка реестров контейнеров
     */
    async getRegistriesRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RegistriesResponse>> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RegistriesResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить список реестров, отправьте GET-запрос на `/api/v1/container-registry`.
     * Получение списка реестров контейнеров
     */
    async getRegistries(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RegistriesResponse> {
        const response = await this.getRegistriesRaw(initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить информацию о реестре, отправьте GET-запрос в `/api/v1/container-registry/{registry_id}`
     * Получение информации о реестре
     */
    async getRegistryRaw(requestParameters: GetRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RegistryResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistry.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RegistryResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить информацию о реестре, отправьте GET-запрос в `/api/v1/container-registry/{registry_id}`
     * Получение информации о реестре
     */
    async getRegistry(requestParameters: GetRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RegistryResponse> {
        const response = await this.getRegistryRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы скачать `.txt`-отчёт по выбранному сканированию с перечнем тегов к удалению, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans/{scan_id}/report`.
     * Скачивание текстового отчёта сканирования реестра
     */
    async getRegistryGcScanReportRaw(requestParameters: GetRegistryGcScanReportRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Blob>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistryGcScanReport.');
        }

        if (requestParameters.scanId === null || requestParameters.scanId === undefined) {
            throw new runtime.RequiredError('scanId','Required parameter requestParameters.scanId was null or undefined when calling getRegistryGcScanReport.');
        }

        const queryParameters: any = {};

        if (requestParameters.lang !== undefined) {
            queryParameters['lang'] = requestParameters.lang;
        }

        if (requestParameters.tz !== undefined) {
            queryParameters['tz'] = requestParameters.tz;
        }

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/gc-scans/{scan_id}/report`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))).replace(`{${"scan_id"}}`, encodeURIComponent(String(requestParameters.scanId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.BlobApiResponse(response);
    }

    /**
     * Чтобы скачать `.txt`-отчёт по выбранному сканированию с перечнем тегов к удалению, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans/{scan_id}/report`.
     * Скачивание текстового отчёта сканирования реестра
     */
    async getRegistryGcScanReport(requestParameters: GetRegistryGcScanReportRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Blob> {
        const response = await this.getRegistryGcScanReportRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить пагинированный список завершённых ручных сканирований реестра контейнеров и флаг текущего выполнения `is_running`, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans`.
     * Получение истории сканирований реестра
     */
    async getRegistryGcScansRaw(requestParameters: GetRegistryGcScansRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<GcScansListResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistryGcScans.');
        }

        const queryParameters: any = {};

        if (requestParameters.limit !== undefined) {
            queryParameters['limit'] = requestParameters.limit;
        }

        if (requestParameters.offset !== undefined) {
            queryParameters['offset'] = requestParameters.offset;
        }

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/gc-scans`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => GcScansListResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить пагинированный список завершённых ручных сканирований реестра контейнеров и флаг текущего выполнения `is_running`, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans`.
     * Получение истории сканирований реестра
     */
    async getRegistryGcScans(requestParameters: GetRegistryGcScansRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<GcScansListResponse> {
        const response = await this.getRegistryGcScansRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить список тарифов, отправьте GET-запрос в `/api/v1/container-registry/presets`.
     * Получение списка тарифов
     */
    async getRegistryPresetsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<SchemasPresetsResponse>> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/presets`,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => SchemasPresetsResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить список тарифов, отправьте GET-запрос в `/api/v1/container-registry/presets`.
     * Получение списка тарифов
     */
    async getRegistryPresets(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<SchemasPresetsResponse> {
        const response = await this.getRegistryPresetsRaw(initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить список репозиториев, отправьте GET-запрос в `/api/v1/container-registry/{registry_id}/repositories`.
     * Получение списка репозиториев
     */
    async getRegistryRepositoriesRaw(requestParameters: GetRegistryRepositoriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RepositoriesResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistryRepositories.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/repositories`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RepositoriesResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить список репозиториев, отправьте GET-запрос в `/api/v1/container-registry/{registry_id}/repositories`.
     * Получение списка репозиториев
     */
    async getRegistryRepositories(requestParameters: GetRegistryRepositoriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RepositoriesResponse> {
        const response = await this.getRegistryRepositoriesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить облегчённый список репозиториев и имён их тегов без метаданных манифестов, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/repositories/tags`.
     * Получение списка репозиториев и их тегов
     */
    async getRegistryRepositoriesTagsRaw(requestParameters: GetRegistryRepositoriesTagsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RepositoriesTagsResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistryRepositoriesTags.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/repositories/tags`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RepositoriesTagsResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить облегчённый список репозиториев и имён их тегов без метаданных манифестов, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/repositories/tags`.
     * Получение списка репозиториев и их тегов
     */
    async getRegistryRepositoriesTags(requestParameters: GetRegistryRepositoriesTagsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RepositoriesTagsResponse> {
        const response = await this.getRegistryRepositoriesTagsRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы получить список правил политики удаления (GC) реестра контейнеров, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/retention-rules`.
     * Получение правил политики удаления образов
     */
    async getRegistryRetentionRulesRaw(requestParameters: GetRegistryRetentionRulesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RetentionRulesListResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling getRegistryRetentionRules.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/retention-rules`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RetentionRulesListResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы получить список правил политики удаления (GC) реестра контейнеров, отправьте GET-запрос на `/api/v1/container-registry/{registry_id}/retention-rules`.
     * Получение правил политики удаления образов
     */
    async getRegistryRetentionRules(requestParameters: GetRegistryRetentionRulesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RetentionRulesListResponse> {
        const response = await this.getRegistryRetentionRulesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы асинхронно запустить пробное (`dry-run`) сканирование реестра без удаления образов, отправьте POST-запрос на `/api/v1/container-registry/{registry_id}/gc-scans`. Статус завершения можно отслеживать через GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans` по полю `is_running`.
     * Запуск ручного сканирования реестра
     */
    async startRegistryGcScanRaw(requestParameters: StartRegistryGcScanRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<StartGcScanResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling startRegistryGcScan.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/gc-scans`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => StartGcScanResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы асинхронно запустить пробное (`dry-run`) сканирование реестра без удаления образов, отправьте POST-запрос на `/api/v1/container-registry/{registry_id}/gc-scans`. Статус завершения можно отслеживать через GET-запрос на `/api/v1/container-registry/{registry_id}/gc-scans` по полю `is_running`.
     * Запуск ручного сканирования реестра
     */
    async startRegistryGcScan(requestParameters: StartRegistryGcScanRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<StartGcScanResponse> {
        const response = await this.startRegistryGcScanRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы обновить информацию о реестре, отправьте PATCH-запрос в `/api/v1/container-registry/{registry_id}`
     * Обновление информации о реестре
     */
    async updateRegistryRaw(requestParameters: UpdateRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RegistryResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling updateRegistry.');
        }

        if (requestParameters.registryEdit === null || requestParameters.registryEdit === undefined) {
            throw new runtime.RequiredError('registryEdit','Required parameter requestParameters.registryEdit was null or undefined when calling updateRegistry.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: RegistryEditToJSON(requestParameters.registryEdit),
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RegistryResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы обновить информацию о реестре, отправьте PATCH-запрос в `/api/v1/container-registry/{registry_id}`
     * Обновление информации о реестре
     */
    async updateRegistry(requestParameters: UpdateRegistryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RegistryResponse> {
        const response = await this.updateRegistryRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Чтобы полностью обновить правила политики удаления (GC) реестра контейнеров, отправьте PUT-запрос на `/api/v1/container-registry/{registry_id}/retention-rules`. Передача пустого массива `rules: []` удаляет все правила.
     * Сохранение правил политики удаления образов
     */
    async updateRegistryRetentionRulesRaw(requestParameters: UpdateRegistryRetentionRulesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<RetentionRulesResponse>> {
        if (requestParameters.registryId === null || requestParameters.registryId === undefined) {
            throw new runtime.RequiredError('registryId','Required parameter requestParameters.registryId was null or undefined when calling updateRegistryRetentionRules.');
        }

        if (requestParameters.updateRetentionRulesIn === null || requestParameters.updateRetentionRulesIn === undefined) {
            throw new runtime.RequiredError('updateRetentionRulesIn','Required parameter requestParameters.updateRetentionRulesIn was null or undefined when calling updateRegistryRetentionRules.');
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("Bearer", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const response = await this.request({
            path: `/api/v1/container-registry/{registry_id}/retention-rules`.replace(`{${"registry_id"}}`, encodeURIComponent(String(requestParameters.registryId))),
            method: 'PUT',
            headers: headerParameters,
            query: queryParameters,
            body: UpdateRetentionRulesInToJSON(requestParameters.updateRetentionRulesIn),
        }, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RetentionRulesResponseFromJSON(jsonValue));
    }

    /**
     * Чтобы полностью обновить правила политики удаления (GC) реестра контейнеров, отправьте PUT-запрос на `/api/v1/container-registry/{registry_id}/retention-rules`. Передача пустого массива `rules: []` удаляет все правила.
     * Сохранение правил политики удаления образов
     */
    async updateRegistryRetentionRules(requestParameters: UpdateRegistryRetentionRulesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<RetentionRulesResponse> {
        const response = await this.updateRegistryRetentionRulesRaw(requestParameters, initOverrides);
        return await response.value();
    }

}

/**
 * @export
 */
export const GetRegistryGcScanReportLangEnum = {
    Ru: 'RU',
    En: 'EN'
} as const;
export type GetRegistryGcScanReportLangEnum = typeof GetRegistryGcScanReportLangEnum[keyof typeof GetRegistryGcScanReportLangEnum];
