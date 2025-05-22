// src/services/chatApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSIsImtpZCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSJ9'; // Ideally fetched from auth state or localStorage

export const chatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://t-bappsvc-westeurope-instance-01.azurewebsites.net/api/summ',
    // prepareHeaders: (headers) => {
    //   headers.set('Content-Type', 'application/json');
    //   headers.set('Authorization', `Bearer ${token}`);
    //   return headers;
    // },
  }),
  endpoints: (builder) => ({
    // Mutation: Get chat history
    getChatHistory: builder.mutation({
      query: () => ({
        url: '/history',
        method: 'POST',
        headers: {
          Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSIsImtpZCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSJ9.eyJhdWQiOiJodHRwczovL21hbmFnZW1lbnQuY29yZS53aW5kb3dzLm5ldC8iLCJpc3MiOiJodHRwczovL3N0cy53aW5kb3dzLm5ldC8xZjAwNzYzYS0xZjg3LTQ3M2ItYmJhMS1iNmM3NDZhZjAzZTQvIiwiaWF0IjoxNzQ1OTIwODY2LCJuYmYiOjE3NDU5MjA4NjYsImV4cCI6MTc0NTkyNjU1NiwiYWNyIjoiMSIsImFpbyI6IkFVUUF1LzhaQUFBQTdHUXkydDZ3WklyVGJRNUtCYmtVMFAyUTM0RDV6b0JhSk5Udy9NeVBZdHRHRk1zYmY1eVp5cWhiT2g1L3JScFdITU51NGRYSVFSMUxiNmdFdzRoOTJBPT0iLCJhbXIiOlsicHdkIl0sImFwcGlkIjoiMDRiMDc3OTUtOGRkYi00NjFhLWJiZWUtMDJmOWUxYmY3YjQ2IiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJKYWxhc2FrYXJlIiwiZ2l2ZW5fbmFtZSI6IkFuaWtldCIsImdyb3VwcyI6WyI3MjVlMGYwYi00OTYwLTRjNzUtYjViNS0zODliYmQ5Nzk3ZjYiLCJiMTVhMjM0ZS1hYzI2LTQ4ZjktOTUxNS0xNWExYzY1YWMxMmMiLCJkOTVlZGE2ZS0wZjZlLTQxNjgtOThiNC04MzEwNDI4NjcwMzMiLCI1YzY5ZmVjZC00YzBlLTRlZDEtYjE3Ny01ZmJmNTFhMmNlNWQiLCJkNzI2YTZmNi1iMmY0LTQwNjMtOGUxNC01ZTViM2Q4OTg5ZDUiXSwiaWR0eXAiOiJ1c2VyIiwiaXBhZGRyIjoiMTA4LjE0My41Ni4yNTAiLCJuYW1lIjoiQW5pa2V0IEphbGFzYWthcmUiLCJvaWQiOiI1MGY0OTgyNy0zMDU4LTQ2OTktOWUxYi0xYjVhNzg3OWEyOTAiLCJwdWlkIjoiMTAwMzIwMDQ0OTBFODg1NSIsInJoIjoiMS5BU3NBT25ZQUg0Y2ZPMGU3b2JiSFJxOEQ1RVpJZjNrQXV0ZFB1a1Bhd2ZqMk1CTXJBSHdyQUEuIiwic2NwIjoidXNlcl9pbXBlcnNvbmF0aW9uIiwic2lkIjoiMDA0MTdkYjktZGJmNi05ZTAzLTI4N2UtNGE1N2I5NTQxODZiIiwic3ViIjoiand4REp2bEVhQlhRRkQ3RGlrSWtlUTFEa0FacGQ0c2NEd21VTVlxX1ZLbyIsInRpZCI6IjFmMDA3NjNhLTFmODctNDczYi1iYmExLWI2Yzc0NmFmMDNlNCIsInVuaXF1ZV9uYW1lIjoiYS5qYWxhc2FrYXJlQHNldS5lZHUuc2EiLCJ1cG4iOiJhLmphbGFzYWthcmVAc2V1LmVkdS5zYSIsInV0aSI6IjFvRm5YTXdBbFVLRGQ2ODBvbm91QUEiLCJ2ZXIiOiIxLjAiLCJ3aWRzIjpbImI3OWZiZjRkLTNlZjktNDY4OS04MTQzLTc2YjE5NGU4NTUwOSJdLCJ4bXNfaWRyZWwiOiIyMiAxIiwieG1zX3RjZHQiOjEzNDQwODAyNDN9.AnaZMJSw0rAfqNPQnOXSvq4G6UPEsFS9xkJIHNku6PaC2fc5NYlNcvyIjCxX2GoO3wmY0L-SrM5oLTzUZO2JL1WtjzQU8WwNCGsobHLLlhvClH2KVyVYYRmP9lOOoK8LdNiko0gBkNkQ8AAiwg0qxro8Okyno8-e8oALkLwh4CfozUHhVtZNbARpcB6Gi8nw98vK8aUaAsJ6KaHT7aN3I_6ovJRZ079ai5fAmC3Rd9Nna4_Bk3DP_GeZ_cUZ9E56KECJ8W5SLyr1dNby_Jnjl_fF6y0OHrCNIDdRThs5aEK5IxpZd-wO21iBdBB2MrinOBSkHJXuxjC2tU5q69w2cw`,
        },
      }),
    }),

    // Mutation: Send a message
    sendMessage: builder.mutation({
      query: (prompt) => ({
        url: '/qa_main',
        method: 'POST',
        body: prompt , // adjust to match backend payload format
      }),
    }),

    chatHistoryBySession: builder.mutation({
      query: (prompt) => ({
        url: '/history_data',
        method: 'POST',
         
        body: prompt , // adjust to match backend payload format
        headers: {
          Authorization: `Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSIsImtpZCI6IkNOdjBPSTNSd3FsSEZFVm5hb01Bc2hDSDJYRSJ9.eyJhdWQiOiJodHRwczovL21hbmFnZW1lbnQuY29yZS53aW5kb3dzLm5ldC8iLCJpc3MiOiJodHRwczovL3N0cy53aW5kb3dzLm5ldC8xZjAwNzYzYS0xZjg3LTQ3M2ItYmJhMS1iNmM3NDZhZjAzZTQvIiwiaWF0IjoxNzQ1OTIwODY2LCJuYmYiOjE3NDU5MjA4NjYsImV4cCI6MTc0NTkyNjU1NiwiYWNyIjoiMSIsImFpbyI6IkFVUUF1LzhaQUFBQTdHUXkydDZ3WklyVGJRNUtCYmtVMFAyUTM0RDV6b0JhSk5Udy9NeVBZdHRHRk1zYmY1eVp5cWhiT2g1L3JScFdITU51NGRYSVFSMUxiNmdFdzRoOTJBPT0iLCJhbXIiOlsicHdkIl0sImFwcGlkIjoiMDRiMDc3OTUtOGRkYi00NjFhLWJiZWUtMDJmOWUxYmY3YjQ2IiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJKYWxhc2FrYXJlIiwiZ2l2ZW5fbmFtZSI6IkFuaWtldCIsImdyb3VwcyI6WyI3MjVlMGYwYi00OTYwLTRjNzUtYjViNS0zODliYmQ5Nzk3ZjYiLCJiMTVhMjM0ZS1hYzI2LTQ4ZjktOTUxNS0xNWExYzY1YWMxMmMiLCJkOTVlZGE2ZS0wZjZlLTQxNjgtOThiNC04MzEwNDI4NjcwMzMiLCI1YzY5ZmVjZC00YzBlLTRlZDEtYjE3Ny01ZmJmNTFhMmNlNWQiLCJkNzI2YTZmNi1iMmY0LTQwNjMtOGUxNC01ZTViM2Q4OTg5ZDUiXSwiaWR0eXAiOiJ1c2VyIiwiaXBhZGRyIjoiMTA4LjE0My41Ni4yNTAiLCJuYW1lIjoiQW5pa2V0IEphbGFzYWthcmUiLCJvaWQiOiI1MGY0OTgyNy0zMDU4LTQ2OTktOWUxYi0xYjVhNzg3OWEyOTAiLCJwdWlkIjoiMTAwMzIwMDQ0OTBFODg1NSIsInJoIjoiMS5BU3NBT25ZQUg0Y2ZPMGU3b2JiSFJxOEQ1RVpJZjNrQXV0ZFB1a1Bhd2ZqMk1CTXJBSHdyQUEuIiwic2NwIjoidXNlcl9pbXBlcnNvbmF0aW9uIiwic2lkIjoiMDA0MTdkYjktZGJmNi05ZTAzLTI4N2UtNGE1N2I5NTQxODZiIiwic3ViIjoiand4REp2bEVhQlhRRkQ3RGlrSWtlUTFEa0FacGQ0c2NEd21VTVlxX1ZLbyIsInRpZCI6IjFmMDA3NjNhLTFmODctNDczYi1iYmExLWI2Yzc0NmFmMDNlNCIsInVuaXF1ZV9uYW1lIjoiYS5qYWxhc2FrYXJlQHNldS5lZHUuc2EiLCJ1cG4iOiJhLmphbGFzYWthcmVAc2V1LmVkdS5zYSIsInV0aSI6IjFvRm5YTXdBbFVLRGQ2ODBvbm91QUEiLCJ2ZXIiOiIxLjAiLCJ3aWRzIjpbImI3OWZiZjRkLTNlZjktNDY4OS04MTQzLTc2YjE5NGU4NTUwOSJdLCJ4bXNfaWRyZWwiOiIyMiAxIiwieG1zX3RjZHQiOjEzNDQwODAyNDN9.AnaZMJSw0rAfqNPQnOXSvq4G6UPEsFS9xkJIHNku6PaC2fc5NYlNcvyIjCxX2GoO3wmY0L-SrM5oLTzUZO2JL1WtjzQU8WwNCGsobHLLlhvClH2KVyVYYRmP9lOOoK8LdNiko0gBkNkQ8AAiwg0qxro8Okyno8-e8oALkLwh4CfozUHhVtZNbARpcB6Gi8nw98vK8aUaAsJ6KaHT7aN3I_6ovJRZ079ai5fAmC3Rd9Nna4_Bk3DP_GeZ_cUZ9E56KECJ8W5SLyr1dNby_Jnjl_fF6y0OHrCNIDdRThs5aEK5IxpZd-wO21iBdBB2MrinOBSkHJXuxjC2tU5q69w2cw`,
        },
      }),
    }),
  }),
});

export const { useGetChatHistoryMutation, useSendMessageMutation, useChatHistoryBySessionMutation  } = chatApi;
